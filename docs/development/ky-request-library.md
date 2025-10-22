## Why Ky?

Axios is based in XMLHttpRequest (XHR), an API launched in 1999 (26 years old now) and it hadn't received any updates
since 2015.

Due to this, XMLHttpRequest lacks proper support for modern features, like service workers (essential in caching),
streaming responses instead of buffering, performing no-cors requests for caching, avoid following redirects or making
requests without sending cookies.

Axios became the most famous library to handle requests due to its simplicity, but with the standarization of fetch, it
started getting obsolete slowly, leaving modern features out of its scope.

Now that fetch became the modern, native standard, and now having full support on all modern browsers, libraries started
appearing in the last years. like r2 or Ky.

Both libraries have more or less the same features, but Ky has a better documentation and a bigger community.

## Why we switched from axios to ky

Long story short, we had an issue regarding the refresh tokens.

For some reason, once multiple endpoints failed with a 401, those functions were recalled with the new token after the
refresh, but the code execution didn't continue.

In order to properly fix it, and having into consideration that we talked multiple times about adding an offline mode to
the app, we migrated from Axios to Ky and used their native hooks to properly handle refreshes.

## What are the main differences?

Ky is quite simillar to axios in terms of DX, so most of the basic syntax is quite simillar.

i.e.:

```ts
// axios
axios.get()
axios.post()

// ky
ky.get()
ky.post()
```

## Main differences

There are some important main differences that you should consider when creating new API calls:

- Ky params are now URL and an OPTIONS object
- The body is now specified in the OPTIONS object
    - If the body is an object / JSON, it should be sent on the json param. i.e.: { json: data }
    - query params can now be easily sent through the OPTIONS object as an object using the searchParams param. i.e.: {
      searchParams: {limit: 10, page: 2} }
- Response types are now declared in the response object, they are invoked as a function.

    - so, if the response is a JSON, instead of response.data, we should use response.json()
    - we can also chain it to the Ky method like this: ```await ky.get('https://example.com').json()```

    - the response types that we can invoke are:
        - .json()
        - .blob()
        - .formData()
        - .arrayBuffer()
        - .text()

to make an API call to our backend, there is a pre configured Ky instance called renegadeKy

## Sum up

To sum up, here are some examples:

### Call our own API:

```ts
// without body
await renegadeKy.get('users/user').json()

// with body
await renegadeKy.patch('users/user', { json: data }).json()
```

### Call external APIs:
```ts
await ky.get('https://example.com').json()
```

## Official docs

Full docs: https://github.com/sindresorhus/ky 
