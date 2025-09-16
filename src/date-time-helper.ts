class DateTimeHelper {
  constructor(private readonly date: Date) {}

  static from_iso_string(iso_string: string): DateTimeHelper {
    // validate the ISO 8601 format
    if (
      !iso_string ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(iso_string)
    ) {
      throw new Error("Invalid ISO 8601 date string")
    }
    const date = new Date(iso_string)
    if (isNaN(date.getTime())) {
      throw new Error("Invalid date")
    }
    return new DateTimeHelper(date)
  }
}

const dateHelper = DateTimeHelper.from_iso_string("2023-10-01T12:00:00Z")
console.log(dateHelper)
