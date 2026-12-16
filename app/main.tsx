import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "typeser/styles/common.css";
import "typeser/styles/corp.css";
import "./restaurant.css";
import "./home.css";
import {restaurantHeader} from "./restaurant-header";
import {configuration} from "../md";
import {forms} from "../md-forms";
import {launchApp} from "typeser/launcher";
import {app_manager} from "typeser/app-manager";

function launchRestaurantApplication$() {
    const AppManager = app_manager.Launcher$();
    launchApp(context$ => {
        const showUnavailable = context$.init$.application_sites.some(site => site.site_id === 2 && site.request_mode === "www" &&
            new URL(site.url).origin === window.location.origin);
        return <AppManager header_factory$={shell => restaurantHeader(shell, showUnavailable)}
            show_unavailable_commands$={showUnavailable} application_context$={context$} classes$={[configuration, ...forms]}/>;
    });
}
launchRestaurantApplication$();
