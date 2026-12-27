export const mapUrl = "https://maps.app.goo.gl/Qxw7Dxe6UG6ynp3A6";
export const photoUrl = "/assets/couple-placeholder.svg";
export const weddingDateIso = "2027-02-25T00:00:00+07:00";
export const weddingDate = Date.parse(weddingDateIso);
const weddingDay = weddingDateIso.slice(0, 10).replaceAll("-", "");
const [year, month, day] = weddingDateIso.slice(0, 10).split("-").map(Number);
const nextDay = new Date(Date.UTC(year, month - 1, day + 1))
  .toISOString()
  .slice(0, 10)
  .replaceAll("-", "");
export const weddingCalendarStart = weddingDay;
export const weddingCalendarEnd = nextDay;

export const venueMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3912.7199981170825!2d104.83414887363809!3d11.281981288899063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTHCsDE2JzU1LjEiTiAxMDTCsDUwJzEyLjIiRQ!5e0!3m2!1sen!2skh!4v1798357519287!5m2!1sen!2skh";
