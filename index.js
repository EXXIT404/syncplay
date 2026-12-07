/*export default {
    async test({ settings }) {
        return {
            message: "Plugin connected!"
        };
    }
};

export const actions = {
    async myAction({ track }) {
        console.log("My custom action triggered!");
        console.log("Track:", track);

        return {
            message: "Action completed!"
        };
    }
};*/

export function createPlugin(deps={}) {
    return {
        async test({ settings }) {
            return {
                message: "Plugin connected!"
            };
        },
        async myAction({ track }) {
            console.log("My custom action triggered!");
            console.log("Track:", track);

            return {
                message: "Action completed!"
            };
        }
    }
}
export default createPlugin();