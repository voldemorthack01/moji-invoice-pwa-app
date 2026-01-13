import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateInvoice = (client, cartItems, settings) => {
    const doc = new jsPDF();
    const dateStr = new Date().toLocaleDateString('en-AU').replace(/\//g, '-');
    const safeClientName = client.businessName.replace(/\s+/g, '');
    const filename = `${safeClientName}-${dateStr}.pdf`;

    // Colors
    const primaryColor = [16, 185, 129]; // Emerald 500

    // 1. Header
    doc.setFontSize(24);
    doc.setTextColor(40, 40, 40);
    doc.setFont('helvetica', 'bold');
    doc.text("TAX INVOICE", 14, 25);

    // 2. Seller Details (Using Settings)
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'normal');
    doc.text(settings?.businessName || "Moji's Supermarket", 14, 35);
    doc.text(`ABN: ${settings?.abn || "12 345 678 999"}`, 14, 40);
    doc.text(settings?.address || "Sydney, NSW", 14, 45);
    doc.text(settings?.email || "moji@example.com", 14, 50);
    doc.text(settings?.phone || "0400 000 000", 14, 55);

    // 3. Buyer Details (Right Aligned - approx)
    const rightX = 140;
    doc.setFont('helvetica', 'bold');
    doc.text("Bill To:", rightX, 35);
    doc.setFont('helvetica', 'normal');
    doc.text(client.businessName, rightX, 40);
    doc.text(client.address, rightX, 45);
    if (client.abn) doc.text(`ABN: ${client.abn}`, rightX, 55);

    // Date
    doc.text(`Date: ${new Date().toLocaleDateString('en-AU')}`, rightX, 65);

    // 4. Table
    const tableColumn = ["Item", "Quantity", "Unit Price", "Total"];
    const tableRows = [];

    let subtotal = 0;

    cartItems.forEach(item => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;
        const itemTotal = price * quantity;
        subtotal += itemTotal;
        const itemData = [
            item.name || 'Unknown Item',
            `${quantity} ${item.unit || 'unit'}`,
            `$${price.toFixed(2)}`,
            `$${itemTotal.toFixed(2)}`
        ];
        tableRows.push(itemData);
    });

    const gstRate = settings?.gstRate ? (settings.gstRate / 100) : 0.10;
    const gst = subtotal * gstRate;
    const total = subtotal + gst;

    autoTable(doc, {
        startY: 75,
        head: [tableColumn],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: primaryColor, textColor: 255, fontStyle: 'bold' },
        styles: { fontSize: 10, cellPadding: 3 },
        columnStyles: {
            0: { cellWidth: 80 }, // Item
            1: { cellWidth: 30 }, // Qty
            2: { cellWidth: 30 }, // Price
            3: { cellWidth: 30 }, // Total
        }
    });

    // 5. Totals
    const finalY = doc.lastAutoTable.finalY + 10;
    const totalX = 140;

    doc.text(`Subtotal:`, totalX, finalY);
    doc.text(`$${subtotal.toFixed(2)}`, totalX + 55, finalY, { align: 'right' });

    doc.text(`GST (${settings?.gstRate || 10}%):`, totalX, finalY + 7);
    doc.text(`$${gst.toFixed(2)}`, totalX + 55, finalY + 7, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total (${settings?.currency || 'AUD'}):`, totalX, finalY + 16);
    doc.text(`$${total.toFixed(2)}`, totalX + 55, finalY + 16, { align: 'right' });

    // 6. Payment & Bank Info
    const footerY = finalY + 30;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text("Payment Details", 14, footerY);

    doc.setFont('helvetica', 'normal');
    doc.text(`Payment Type: ${settings?.paymentType || 'Bank Transfer'}`, 14, footerY + 5);
    doc.text(`Terms: ${settings?.paymentTerms || '30 Days'}`, 14, footerY + 10);

    doc.setFont('helvetica', 'bold');
    doc.text("Bank Transfer:", 14, footerY + 20);
    doc.setFont('helvetica', 'normal');
    doc.text(`Bank Name: ${settings?.bankName || ''}`, 14, footerY + 25);
    doc.text(`Account Name: ${settings?.accountName || ''}`, 14, footerY + 30);
    doc.text(`BSB: ${settings?.bsb || ''}`, 14, footerY + 35);
    doc.text(`Account Number: ${settings?.accountNumber || ''}`, 14, footerY + 40);

    // Save
    doc.save(filename);
};
