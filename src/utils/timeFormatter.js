function timeFormatter(_date) {
	let year = _date.getFullYear().toString();
	let month = (_date.getMonth() + 1).toString();
	let date = _date.getDate().toString();
	let hour = _date.getHours().toString();
	let minutes = _date.getMinutes().toString();

	if (month.length === 1) month = "0" + month;
	if (date.length === 1) date = "0" + date;
	if (hour.length === 1) hour = "0" + hour;
	if (minutes.length === 1) minutes = "0" + minutes;

	return `${year}-${month}-${date} ${hour}:${minutes}`;
}

export default timeFormatter;
