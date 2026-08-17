"use strict";

const connection = new signalR.HubConnectionBuilder()
    .withUrl("/chatHub")
    .withAutomaticReconnect()
    .build();

connection.on("ReceiveMessage", function (user, message) {

    const li = document.createElement("li");

    li.textContent = user + ": " + message;

    document.getElementById("messageList").appendChild(li);
});

async function startConnection() {

    try {

        await connection.start();

        console.log("SignalR Connected.");

    }
    catch (err) {

        console.error(err);

        setTimeout(startConnection, 5000);
    }
}

document.getElementById("sendButton").addEventListener("click", async function () {

    const user = document.getElementById("userInput").value;

    const message = document.getElementById("messageInput").value;

    if (user === "" || message === "") {

        alert("Please enter both user name and message.");

        return;
    }

    try {

        await connection.invoke(
            "SendMessage",
            user,
            message);

        document.getElementById("messageInput").value = "";
    }
    catch (err) {

        console.error(err);
    }
});

startConnection();