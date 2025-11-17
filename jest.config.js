module.exports = {
    "roots": [
        "<rootDir>/src"
    ],
    "testMatch": [
        "**/test/unit/**/*.+(ts|tsx|js)",
        "**/?(*.)+(spec|test).+(ts|tsx|js)"
    ],
    "transform": {
        "^.+\\.(ts|tsx)$": "ts-jest"
    },
}
