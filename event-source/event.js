(function(){
    const evtSource = new EventSource("sse.php");
    const eventList = document.querySelector("ul");

    evtSource.onmessage = (e) => {
    var message = `message: ${e.data}`;
    console.log(message);

    const newElement = document.createElement("li");

    newElement.textContent = `message: ${e.data}`;
    eventList.appendChild(newElement);
    };
})();


function delay(){
const sse = new EventSource("/api/v1/sse");

/*
 * This will listen only for events
 * similar to the following:
 *
 * event: notice
 * data: useful data
 * id: some-id
 */
sse.addEventListener("notice", (e) => {
  console.log(e.data);
});

/*
 * Similarly, this will listen for events
 * with the field `event: update`
 */
sse.addEventListener("update", (e) => {
  console.log(e.data);
});

/*
 * The event "message" is a special case, as it
 * will capture events without an event field
 * as well as events that have the specific type
 * `event: message` It will not trigger on any
 * other event type.
 */
sse.addEventListener("message", (e) => {
  console.log(e.data);
});
};
