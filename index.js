export default {
    async test({settings}) {
        return {
            message: "Plugin connected!"
        };
    },
};

export const actions = {
    async myAction({ settings, track }) {
        console.log("My custom action triggered!");
        console.log("Track:", track);

        return {
            message: "Action completed!"
        };
    }
};