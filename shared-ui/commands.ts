// Defer form runtime imports until metadata initialization has finished.
export async function loadCommands(){
    return import("./basis")
}
