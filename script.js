let month = document.querySelector(".month");
let day = document.querySelector(".day");
let date = document.querySelector(".date");
let year = document.querySelector(".year");

const dates = new Date();

month.innerText = dates.toLocaleString("en", {month : "long",});
day.innerText = dates.toLocaleString("en", {weekday : "long",});
date.innerText = dates.getDate();
year.innerText = dates.getFullYear();