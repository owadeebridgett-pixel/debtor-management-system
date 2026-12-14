const today = new Date();
today.setHours(0,0,0,0);

const output = [];

for (const item of $input.all()) {
  const row = item.json;

  // Mark paid invoices as processed and skip
  if (row["Status"] === "Paid") {
    output.push({
      json: {
        row_number:     row["row_number"],
        invoice_number: row["Invoice No."],
        client_name:    row["Client Name"],
        client_contact: row["Client Contact Email"],
        amount:         parseFloat(row["Invoice Amount (ZAR)"]),
        days_overdue:   0,
        due_date:       "",
        notice_type:    "paid"
      }
    });
    continue;
  }

  if (row["Processed"] === "Yes") continue;

  const invoiceDate = new Date(row["Invoice Date"]);
  const dueDate = new Date(invoiceDate);
  dueDate.setDate(dueDate.getDate() + parseInt(row["Payment Terms (Days)"]));

  const daysOverdue = today > dueDate
    ? Math.floor((today - dueDate) / (1000 * 60 * 60 * 24))
    : 0;

  let noticeType;
  if (daysOverdue >= 17)      noticeType = "day_17_final";
  else if (daysOverdue >= 10) noticeType = "day_10_overdue";
  else if (daysOverdue >= 3)  noticeType = "day_3_reminder";
  else                        noticeType = "none";

  if (noticeType === "none") continue;

  output.push({
    json: {
      row_number:     row["row_number"],
      invoice_number: row["Invoice No."],
      client_name:    row["Client Name"],
      client_contact: row["Client Contact Email"],
      amount:         parseFloat(row["Invoice Amount (ZAR)"]),
      days_overdue:   daysOverdue,
      due_date:       dueDate.toISOString().split("T")[0],
      notice_type:    noticeType
    }
  });
}

return output;
