const date = "202302";
const time_period = "m";

let mainUrl = new URL(
  "NBUStatService/v1/statdirectory/inflation",
  "https://bank.gov.ua/",
);
mainUrl.searchParams.append("date", date);
mainUrl.searchParams.append("period", time_period);
mainUrl.searchParams.append("json", "");

console.info(mainUrl.toString());
