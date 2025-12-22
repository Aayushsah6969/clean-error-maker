# clean-error-maker

A tiny utility for creating consistent, structured HTTP errors in Node.js and Express-js.

## Installation

```
npm install clean-error-maker
```

## Usage

```js
const { httpError } = require("clean-error-maker");

throw httpError(404, "User not found");
```

## Example Output

```json
{
  "status": 404,
  "message": "User not found",
  "success": false,
  "timestamp": "2025-12-12T15:00:10.000Z",
  "data": null
}
```

## With Extra Data

```js
throw httpError(400, "Invalid input", { field: "email" });
```


## Why Use This?

* Consistent error structure
* Ready for Express API responses
* Includes timestamp
* Preserves stack trace
* Supports custom data

## Ideal For

* Backend APIs
* Express.js apps
* Microservices
* Clean error handling
