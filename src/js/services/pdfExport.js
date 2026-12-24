import { jsPDF } from "jspdf";
import { loadTasks } from "../storage/taskStorage";
import { loadSettings } from "../storage/settingsStorage";
import autoTable from "jspdf-autotable";
import flowSpaceLogo from "../../assets/Favicon.png";

export async function exportPDF() {

    const doc = new jsPDF();

    const tasks = loadTasks();
    const settings = loadSettings("flowSpaceSettings") || {};

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    const margin = 15;

    // ==========================
    // THEME COLORS
    // ==========================

    const colors = {
        background: "#FFF1E6",
        primary: "#E88945",
        dark: "#292521",
        muted: "#79685C",
        card: "#FFFAF5",
        alternate: "#F8E6D7",
        border: "#E8D2C1",
        white: "#FFFFFF",
        high: "#D65343",
        medium: "#B77925",
        low: "#3979B8",
        completed: "#39845A",
        pending: "#B77925"
    };

    // ==========================
    // DYNAMIC DATE AND TIME
    // ==========================

    const now = new Date();

    const generatedDate = now.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    const generatedTime = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    // ==========================
    // DYNAMIC PROFILE NAME
    // ==========================

    const profileName = settings.displayName || "Student";

    // ==========================
    // TASK DATA
    // ==========================

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function(task) {

        return task.status?.toLowerCase() === "completed";

    }).length;

    const pendingTasks = totalTasks - completedTasks;

    const taskRows = tasks.map(function(task) {

        return [
            task.title || "-",
            task.category || "-",
            task.priority || "-",
            task.dueDate || "-",
            task.status || "-"
        ];

    });

    // ==========================
    // PAGE BACKGROUND
    // ==========================

    function drawBackground() {

        doc.setFillColor(colors.background);

        doc.rect(
            0,
            0,
            pageWidth,
            pageHeight,
            "F"
        );

    }

    drawBackground();

    // ==========================
    // FLOW SPACE LOGO
    // ==========================

    const logo = new Image();

    logo.src = flowSpaceLogo;

    await logo.decode();

    doc.addImage(
        logo,
        "PNG",
        margin,
        15,
        14,
        14
    );

    // ==========================
    // BRAND NAME
    // ==========================

    doc.setFont("helvetica", "bold");
    doc.setFontSize(19);
    doc.setTextColor(colors.dark);

    doc.text(
        "Flow Space",
        margin + 19,
        22
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(colors.muted);

    doc.text(
        "Student Productivity Workspace",
        margin + 19,
        28
    );

    // ==========================
    // HEADER SEPARATOR
    // ==========================

    doc.setDrawColor(colors.border);
    doc.setLineWidth(0.5);

    doc.line(
        margin,
        35,
        pageWidth - margin,
        35
    );

    // ==========================
    // REPORT TITLE
    // ==========================

    doc.setFont("helvetica", "bold");
    doc.setFontSize(27);
    doc.setTextColor(colors.dark);

    doc.text(
        "Task Report",
        margin,
        49
    );

    // ==========================
    // PROFILE INFORMATION
    // ==========================

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(colors.muted);

    doc.text(
        "Profile: " + profileName,
        margin,
        57
    );

    doc.text(
        generatedDate + " | " + generatedTime,
        pageWidth - margin,
        57,
        { align: "right" }
    );

    // ==========================
    // SUMMARY CARDS
    // ==========================

    const cardGap = 5;

    const cardWidth =
        (pageWidth - margin * 2 - cardGap * 2) / 3;

    const cardHeight = 25;
    const cardY = 65;

    const summary = [
        {
            label: "Total Tasks",
            value: totalTasks,
            color: colors.primary
        },
        {
            label: "Completed",
            value: completedTasks,
            color: colors.completed
        },
        {
            label: "Pending",
            value: pendingTasks,
            color: colors.pending
        }
    ];

    summary.forEach(function(item, index) {

        const cardX =
            margin + index * (cardWidth + cardGap);

        // Card background

        doc.setFillColor(colors.card);
        doc.setDrawColor(colors.border);
        doc.setLineWidth(0.3);

        doc.roundedRect(
            cardX,
            cardY,
            cardWidth,
            cardHeight,
            3,
            3,
            "FD"
        );

        // Card label

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(colors.muted);

        doc.text(
            item.label,
            cardX + 5,
            cardY + 8
        );

        // Card value

        doc.setFont("helvetica", "bold");
        doc.setFontSize(23);
        doc.setTextColor(item.color);

        doc.text(
            String(item.value),
            cardX + 5,
            cardY + 20
        );

    });

    // ==========================
    // TASK DETAILS HEADING
    // ==========================

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(colors.dark);

    doc.text(
        "Task Details",
        margin,
        104
    );

    // ==========================
    // TASK TABLE
    // ==========================

    autoTable(doc, {

        startY: 110,

        margin: {
            left: margin,
            right: margin,
            top: 25,
            bottom: 22
        },

        theme: "plain",

        head: [
            ["Task", "Category", "Priority", "Due Date", "Status"]
        ],

        body: taskRows,

        // General table styling

        styles: {
            font: "helvetica",
            fontSize: 9,
            textColor: colors.dark,
            cellPadding: 4,
            lineWidth: 0,
            overflow: "linebreak",
            valign: "middle"
        },

        // Table header

        headStyles: {
            fillColor: colors.primary,
            textColor: colors.white,
            fontStyle: "bold",
            fontSize: 10,
            cellPadding: 4
        },

        // Table rows

        bodyStyles: {
            fillColor: colors.card
        },

        alternateRowStyles: {
            fillColor: colors.alternate
        },

        // Column widths

        columnStyles: {

            0: {
                cellWidth: 53
            },

            1: {
                cellWidth: 34
            },

            2: {
                cellWidth: 28
            },

            3: {
                cellWidth: 32
            },

            4: {
                cellWidth: 33
            }

        },

        // ==========================
        // PRIORITY AND STATUS COLORS
        // ==========================

        didParseCell: function(data) {

            if (data.section !== "body") {
                return;
            }

            const value = String(
                data.cell.raw
            ).toLowerCase();

            // Priority

            if (data.column.index === 2) {

                data.cell.styles.fontStyle = "bold";

                if (value === "high") {

                    data.cell.styles.textColor = colors.high;

                }

                else if (value === "medium") {

                    data.cell.styles.textColor = colors.medium;

                }

                else if (value === "low") {

                    data.cell.styles.textColor = colors.low;

                }

            }

            // Status

            if (data.column.index === 4) {

                data.cell.styles.fontStyle = "bold";

                if (value === "completed") {

                    data.cell.styles.textColor = colors.completed;

                }

                else if (value === "pending") {

                    data.cell.styles.textColor = colors.pending;

                }

            }

        },

        // ==========================
        // ADDITIONAL PAGE DESIGN
        // ==========================

        willDrawPage: function(data) {

            if (data.pageNumber > 1) {

                drawBackground();

                doc.setFont("helvetica", "bold");
                doc.setFontSize(14);
                doc.setTextColor(colors.dark);

                doc.text(
                    "Flow Space | Task Report",
                    margin,
                    15
                );

            }

        }

    });

    // ==========================
    // FOOTER AND PAGE NUMBERS
    // ==========================

    const totalPages = doc.getNumberOfPages();

    for (let page = 1; page <= totalPages; page++) {

        doc.setPage(page);

        doc.setDrawColor(colors.border);
        doc.setLineWidth(0.4);

        doc.line(
            margin,
            pageHeight - 17,
            pageWidth - margin,
            pageHeight - 17
        );

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.setTextColor(colors.muted);

        doc.text(
            "Flow Space | Task Report",
            margin,
            pageHeight - 10
        );

        doc.text(
            "Page " + page + " of " + totalPages,
            pageWidth - margin,
            pageHeight - 10,
            { align: "right" }
        );

    }

    // ==========================
    // DYNAMIC PDF FILENAME
    // ==========================

    const year = now.getFullYear();

    const month = String(
        now.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        now.getDate()
    ).padStart(2, "0");

    const hours = String(
        now.getHours()
    ).padStart(2, "0");

    const minutes = String(
        now.getMinutes()
    ).padStart(2, "0");

    const seconds = String(
        now.getSeconds()
    ).padStart(2, "0");

    const milliseconds = String(
        now.getMilliseconds()
    ).padStart(3, "0");

    const fileName =
        `Flow-Space-Report-${year}-${month}-${day}_${hours}-${minutes}-${seconds}-${milliseconds}.pdf`;

    // ==========================
    // SAVE PDF
    // ==========================

    doc.save(fileName);

}