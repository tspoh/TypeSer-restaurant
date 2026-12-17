import {useId, useState} from "react"
import type {AppManagerHeaderContentProps, AppManagerShellContext} from "typeser/app-manager"
import {gAllOpenForms} from "src/platform/runtime/globals"
import type {RuntimeForm} from "src/platform/ui/form/runtime-form"
import {Link$} from "src/platform/ui/common/Link"
import {rest_customer_return, rest_output, rest_receipt} from "../md"
import {rest_sales_profit} from "../forms/rest_sales_profit"
import {rest_stock_statement} from "../forms/rest_stock_statement"

function screenGuide(manager: AppManagerShellContext["manager$"]) {
    // A document opened over a report leaves the workspace route unchanged.
    const active = Array.from(gAllOpenForms as Set<RuntimeForm<any>>).findLast(form =>
        form.layout_states_$.manager$ === manager && form.layout_states_$.visible$ && !form.layout_states_$.blocked$)
    const current = (active ?? manager.header_active_form$)?.form_class_$
    if (current === rest_sales_profit) return {
        title: "Sales and gross profit",
        rule: "Restaurant combines sales, returns and production costs. Select a product to see which documents contributed to the total.",
        platform: "TypeSer runs the report under your access rules and connects the selected row to its documents.",
        file: "forms/rest_sales_profit.tsx#L52-L76", label: "View report SQL",
    }
    if (current === rest_stock_statement) return {
        title: "Stock statement",
        rule: "Restaurant adds receipts and subtracts issues to calculate the closing quantity and cost for each product.",
        platform: "TypeSer filters the stock movements for your role, then displays the result in a sortable, exportable grid.",
        file: "forms/rest_stock_statement.tsx#L48-L70", label: "View stock SQL",
    }
    if (current?.owner$ === rest_output) return {
        title: "Production",
        rule: "Restaurant expands a drink into its recipe ingredients. A prepared dish can leave stock as a finished serving.",
        platform: "TypeSer opens the document, tracks unsaved edits and posts the resulting movements in one transaction.",
        file: "shared-ui/basis.ts#L285-L304", label: "View recipe logic",
    }
    if (current?.owner$ === rest_customer_return) return {
        title: "Customer returns",
        rule: "A return reduces sales. If the kitchen has to discard an item, the report records that loss separately.",
        platform: "TypeSer keeps the posted movements linked to the document so you can trace the numbers back to the sale.",
        file: "forms/rest_sales_profit.tsx#L56-L65", label: "View return logic",
    }
    if (current?.owner$ === rest_receipt) return {
        title: "Purchases",
        rule: "Restaurant assigns receipts to a branch and a warehouse. A reader can inspect a receipt without posting it.",
        platform: "TypeSer applies PostgreSQL row policies to the data and exposes the available commands on the form.",
        file: "triggers/rest_access-on_configuration_pre_policies.sql", label: "View access rules",
    }
    return {
        title: "Inside the rewrite",
        rule: "The Restaurant project defines the recipes, stock movements and costing rules. It’s an MIT-licensed starting point for your own application.",
        platform: "TypeSer turns the TypeScript model into PostgreSQL storage, forms and permissions. The same machinery runs every screen in this app.",
        file: "", label: "Browse Restaurant",
    }
}

export function restaurantHeader({manager$}: AppManagerShellContext, demo: boolean) {
    return function RestaurantHeader({home_route$, navigate$}: AppManagerHeaderContentProps) {
        const [guide, setGuide] = useState(() => screenGuide(manager$))
        const panel = useId()
        const repo = "https://github.com/tspoh/TypeSer-restaurant"
        return <div className="rest-top">
            <Link$ className="rest-brand" to$={home_route$} onNavigate$={navigate$} aria-label="Restaurant home">
                <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                    <path d="M3 16a9 9 0 0 1 18 0M1.5 16.5h21M4 20h16M12 7V4M10.5 4h3M7 13a6 6 0 0 1 2-2.3"/>
                </svg>
                <span>Restaurant</span>
            </Link$>
            {demo && <><span className="rest-pilot">Pilot</span><span className="rest-quiet">Edits won’t be saved</span></>}
            <a className="rest-by" href="https://typeser.com/" target="_blank" rel="noopener noreferrer"><span>Built with </span>TypeSer</a>
            <button className="rest-how" type="button" popoverTarget={panel} aria-label="How this works" title="How this works">
                <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
                    <path d="m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18"/>
                </svg>
                <span>How this works</span>
            </button>
            <section className="rest-inspector" id={panel} popover="auto" aria-label="How this works"
                onBeforeToggle={event=>{ if (event.newState === "open") setGuide(screenGuide(manager$)) }}>
                <button type="button" className="rest-close" aria-label="Close guide" popoverTarget={panel} popoverTargetAction="hide">×</button>
                <div className="rest-eyebrow">How this works</div>
                <h2>{guide.title}</h2>
                <p>{guide.rule}</p>
                <a href={guide.file ? repo+"/blob/v0.0.3/"+guide.file : repo} target="_blank" rel="noopener noreferrer">{guide.label} ↗</a>
                <h3>Built with TypeSer</h3>
                <p>{guide.platform}</p>
                <a href="https://github.com/tspoh/TypeSer" target="_blank" rel="noopener noreferrer">Platform source ↗</a>
                <hr/>
                <h3>Start from Restaurant</h3>
                <p>Create an editable learning copy in solutions/cafe/ (use another folder with --clean for a clean app without The Quay):</p>
                <code>npm create typeser@2.0.14 cafe -- --template=@typeser/restaurant@0.0.3</code>
                <h3>Preview in Docker</h3>
                <p>In the <a href="https://github.com/tspoh/TypeSer/blob/main/docs/docker-dev.md#choose-a-configuration" target="_blank" rel="noopener noreferrer">Docker setup ↗</a>, use this package for a local preview.</p>
                <code>TYPESER_DEMO_PACKAGE=@typeser/restaurant@0.0.3</code>
                {demo && <small>Run locally to test write permissions. This pilot includes changes made since the npm release.</small>}
            </section>
        </div>
    }
}
