export default {
    async test({ settings }) {
        return {
            message: "Plugin connected!"
        };
    },

    actions: {
        myAction: {
            label: "My custom action",
            target: "track",

            async run({ trackIds }) {
                console.log("Selected tracks:", trackIds);

                return {
                    message: "Action completed!"
                };
            }
        }
    }
};