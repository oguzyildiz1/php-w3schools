(function(){
    const eventList = document.querySelector('ul');
    
    function startChat(){        
        const evtSource = new EventSource("sse.php");
    
        evtSource.onmessage = (e) => {
            var message = `message: ${e.data}`;

            const newElement = document.createElement("li");
            newElement.textContent = `message: ${e.data}`;
            eventList.appendChild(newElement);
        };

        function endChat(){
            console.log("connection closed");
            evtSource.close();
        }
        
        const buttonFinish = document.querySelector("#finish");
        buttonFinish.onclick = endChat;
    }

    const buttonStart = document.querySelector("#start");
    buttonStart.onclick = startChat;
    
    /*buttonFinish.onclick = () => {
        console.log("Connection closed");
        evtSource.close();
    };*/
})();