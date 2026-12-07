export default {
    async test({ settings }) {
        return {
            message: "Plugin connected!"
        };
    },

    actions: {
        async myAction({ settings, track }) {
            console.log(track);

            return {
                message: "Action completed!"
            };
        }
    }
};