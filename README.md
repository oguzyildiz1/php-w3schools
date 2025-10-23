# Chat Program Infrastructure
<img src="src/img/chat-with-events.png" width="200px" />
<a href="./event-source/">Event Source Chat example</a>

### How to use Event Source api
It sends the data from a php script to javascript browser. It makes a connection to the client(browser).

`const evtSource = new EventSource("sse.php"); `

Then the data can be used in html...

```js
evtSource.onmessage = (e) => {
  const newElement = document.createElement("li");

  newElement.textContent = `message: ${e.data}`;
  eventList.appendChild(newElement);
};
```

Php server file should contain reqired headers at start:

```php 
    header('Content-Type: text/event-stream');
    header('Cache-Control: no-cache');
    header('Connection: keep-alive');
```

<a href="https://developer.mozilla.org/en-US/docs/Web/API/EventSource">More Info at MDN DOCS</a>