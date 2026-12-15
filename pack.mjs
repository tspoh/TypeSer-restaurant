import {execFileSync} from 'node:child_process';
import {copyFileSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync, writeFileSync} from 'node:fs';
import path from 'node:path';

// Keep the checkout's editable registry and platform link out of the portable package.
function pack() {
    const root = realpathSync(import.meta.dirname);
    const read = file => JSON.parse(readFileSync(path.join(root, file), 'utf8'));
    const manifest = read('package.json');
    const registry = read('typeser-apps.json');
    const platform = read('../../package.json');
    if (platform.name !== 'typeser' || manifest.dependencies.typeser !== 'file:../..')
        throw new Error('Expected the local TypeSer checkout');
    const npm = process.env.npm_execpath;
    if (!npm) throw new Error('Run npm run pack:configuration');
    const output = path.join(root, '.local');
    mkdirSync(output, {recursive: true});
    if (realpathSync(output) !== output) throw new Error('Expected a physical output directory');
    const stage = mkdtempSync(path.join(output, 'pack-'));
    try {
        const copy = relative => {
            const source = path.join(root, relative);
            if (realpathSync(source) !== source) throw new Error('Unexpected package input link: ' + relative);
            copyFileSync(source, path.join(stage, relative));
        };
        const copySources = dir => {
            if (realpathSync(path.join(root, dir)) !== path.join(root, dir)) throw new Error('Unexpected directory link: ' + dir);
            mkdirSync(path.join(stage, dir), {recursive: true});
            for (const entry of readdirSync(path.join(root, dir), {withFileTypes: true})) {
                if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
                const relative = path.join(dir, entry.name);
                if (entry.isSymbolicLink()) throw new Error('Unexpected link: ' + relative);
                if (entry.isDirectory()) copySources(relative);
                else if (/\.(tsx?|sql|html|css|json|png|ico|svg|webp)$/.test(entry.name)) copy(relative);
            }
        };
        for (const file of ['md.tsx', 'md-forms.tsx', 'tsconfig.json', 'vite.config.mjs']) copy(file);
        for (const dir of ['app', 'dba', 'forms', 'triggers', 'sites', 'setup', 'shared-ui']) copySources(dir);
        const schema = registry.schemas.restaurant;
        const prefix = schema.sourcePath + '/';
        const local = value => {
            if (!value.startsWith(prefix)) throw new Error('Unexpected source path ' + value);
            return value.slice(prefix.length);
        };
        registry.environments.dev = {...registry.environments.dev, database: 'restaurant', authoringPort: 18032};
        Object.assign(schema, {sourcePath: '.', localNumber: 1, primaryApplication: 'restaurant.app'});
        schema.targets.dev.authOrigin = 'http://localhost:18011';
        for (const [key, app] of Object.entries(registry.applications)) {
            const site = ['restaurant.dba', 'restaurant.auth', 'restaurant.app'].indexOf(key);
            if (site === -1) throw new Error('Choose a portable port for ' + key);
            app.targets.dev.entryPointId = 18000 + 10 * site;
            if (app.requestMode === 'auth') {
                app.sourcePath = 'node_modules/typeser/src/auth';
                app.assets.publicDir = app.sourcePath + '/public';
            } else {
                app.sourcePath = local(app.sourcePath);
                app.assets.publicDir = local(app.assets.publicDir);
            }
        }
        const {version, type, imports, dependencies} = manifest;
        delete dependencies.typeser;
        const release = {
            name: '@typeser/restaurant', version, type, imports, dependencies,
            peerDependencies: {typeser: platform.version},
            repository: {type: 'git', url: 'git+https://github.com/tspoh/TypeSer-restaurant.git'}
        };
        for (const [file, data] of [['package.json', release], ['typeser-apps.json', registry]])
            writeFileSync(path.join(stage, file), JSON.stringify(data, null, 2) + '\n', {flag: 'wx'});
        const [info] = JSON.parse(execFileSync(process.execPath, [npm, 'pack', '--ignore-scripts', '--json', '--workspaces=false'],
            {cwd: stage, encoding: 'utf8', windowsHide: true}));
        if (info.filename !== 'typeser-restaurant-' + version + '.tgz') throw new Error('Unexpected archive');
        renameSync(path.join(stage, info.filename), path.join(output, info.filename));
        console.log(path.join(output, info.filename), info.integrity);
    } finally {
        if (realpathSync(stage) === stage && path.dirname(stage) === output) rmSync(stage, {recursive: true, force: true});
    }
}

pack();
