
import EventEmitter from "events";

const eventEmitter = new EventEmitter();

// Listen for user registration
eventEmitter.on("userRegistered", (username) => {
    console.log(`New user registered: ${username}`);
});

// Listen for note creation
eventEmitter.on("noteCreated", (title) => {
    console.log(`New note created: ${title}`);
});

export default eventEmitter;
