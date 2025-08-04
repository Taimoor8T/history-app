"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const eventsContainer = document.getElementById("events");
function fetchTodayInHistory() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch("https://history.muffinlabs.com/date");
            const data = yield response.json();
            const today = new Date();
            const formattedDate = today.toDateString();
            const heading = document.createElement("h2");
            heading.textContent = `Events on ${formattedDate}`;
            eventsContainer.appendChild(heading);
            const list = document.createElement("ul");
            const events = data.data.Events.slice(0, 5);
            events.forEach((event) => {
                const li = document.createElement("li");
                li.textContent = `${event.year}: ${event.text}`;
                list.appendChild(li);
            });
            eventsContainer.appendChild(list);
        }
        catch (error) {
            console.error("Failed to fetch history:", error);
            eventsContainer.innerHTML = "<p>Could not load events</p>";
        }
    });
}
fetchTodayInHistory();
