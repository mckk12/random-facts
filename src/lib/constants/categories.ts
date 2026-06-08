const INPUT_TYPES = {
    TEXT: "text",
    NUMBER: "number"
} as const;


export const API_SOURCES = {
    KANYE_QUOTE: {
        title: "Random Kanye Quote",
        description: "Getting inspirational",
        url: "https://api.kanye.rest/",
        requiresInput: false
    },
    RANDOM_JOKE: {
        title: "Random Joke",
        description: "Laughing a bit",
        url: "https://official-joke-api.appspot.com/random_joke",
        requiresInput: false
    },
    RANDOM_FACT: {
        title: "Random Fact",
        description: "Learning something new",
        url: "https://uselessfacts.jsph.pl/random.json?language=en",
        requiresInput: false
    },
    NUMBER_FACT: {
        title: "Random Number Fact",
        description: "Fun with numbers",
        url: "http://number-trivia.com/",
        requiresInput: true,
        inputType: INPUT_TYPES.NUMBER,
    }
} as const;

export type Category = keyof typeof API_SOURCES;

export const CATEGORIES = Object.keys(API_SOURCES) as Category[];