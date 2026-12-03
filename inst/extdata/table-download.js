document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll("div[data-pagedtable]")
    .forEach((table, i) => {

      const source = table.querySelector(
        "script[data-pagedtable-source]"
      );

      if (!source) return;

      const { columns, data } = JSON.parse(source.textContent);

      const button = document.createElement("button");
      button.textContent = "Download CSV";
      button.className = "btn btn-outline-secondary btn-sm";
      button.style.marginBottom = "8px";
      button.type = "button";

      button.addEventListener("click", function () {

        const escape = value =>
          '"' + String(value ?? "").replace(/"/g, '""') + '"';

        const header = columns.map(col => escape(col.label));

        const rows = data.map(row =>
          columns.map(col => escape(row[col.name]))
        );

        const csv = [header, ...rows]
          .map(row => row.join(","))
          .join("\r\n");

        const blob = new Blob(["\uFEFF", csv], {
          type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `table-${i + 1}.csv`;
        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });

      table.before(button);
    });
});
