// One response helper shared by all three routers.
// Author: Sage Odesanya

const jsonMessage = (message) => ({ message });

// Sends the matches, or a "not found" message when there are none
const sendMatches = (resp, matches, notFoundMessage) => {
    resp.json(matches.length > 0 ? matches : jsonMessage(notFoundMessage));
};

export { jsonMessage, sendMatches };