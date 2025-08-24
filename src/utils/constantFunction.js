const baseURL = import.meta.env.VITE_BASE_API_URL;

export function tokenPayload(token) {
  if (!token) return null;
  const tokenParts = token.split(".");
  const payload = JSON.parse(atob(tokenParts[1]));
  return payload;
}
export function formatIndianNumber(number) {
  if (!number) return "";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(number);
}
export function formatDate(dateStr) {
  if (!dateStr) return "";

  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return ""; // handle invalid dates

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const day = date.getUTCDate(); // use UTC to avoid timezone shift
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();

  return `${day} ${month}, ${year}`;
}

export function formatDateMMDDYYYY(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date)) return "";
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const year = date.getFullYear();
  return `${month}-${day}-${year}`;
}

export function formatDateYYYYMMDD(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date)) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatIndianCurrency(value) {
  if (value >= 10000000) {
    const crValue = value / 10000000;
    return "₹" + crValue.toFixed(2) + "cr";
  } else if (value >= 100000) {
    const lakhsValue = value / 100000;
    return "₹" + lakhsValue.toFixed(2) + "L";
  } else {
    return Number(value).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
  }
}
export function formatDateFromDDMMYY(dateStr) {
  const [day, month, year] = dateStr.split("-");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthName = months[parseInt(month, 10) - 1];
  return `${day} ${monthName}, ${year}`;
}
