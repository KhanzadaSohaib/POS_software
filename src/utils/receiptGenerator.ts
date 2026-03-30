import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';
import { Sale } from '../types';

export const generateReceipt = (sale: Sale): void => {
  const doc = new jsPDF();
  
  // Header with Urdu/English mixed
  doc.setFontSize(24);
  doc.setTextColor(40, 40, 40);
  doc.setFont('helvetica', 'bold');
  doc.text('📚👕 ProPOS', 105, 20, { align: 'center' });
  
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'normal');
  doc.text('Book Store & Dressing Shop', 105, 28, { align: 'center' });
  doc.text('کتابوں اور کپڑوں کی دکان', 105, 33, { align: 'center' });
  
  // Store info
  doc.setFontSize(9);
  doc.text('123 Main Boulevard, Gulberg, Lahore', 105, 40, { align: 'center' });
  doc.text('Phone: +92 300 1234567 | Email: store@propos.pk', 105, 45, { align: 'center' });
  doc.text('NTN: 1234567-8', 105, 50, { align: 'center' });
  
  // Receipt info
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'bold');
  doc.text('SALES RECEIPT / رسید فروش', 105, 58, { align: 'center' });
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Bill No: ${sale.billNumber}`, 20, 68);
  doc.text(`Date: ${format(new Date(sale.createdAt), 'dd/MM/yyyy hh:mm a')}`, 20, 73);
  doc.text(`Cashier: ${sale.cashierName}`, 20, 78);
  
  // Customer info
  doc.setFont('helvetica', 'bold');
  doc.text('Customer Details:', 20, 86);
  doc.setFont('helvetica', 'normal');
  doc.text(`Name: ${sale.customerName}`, 20, 91);
  doc.text(`Phone: ${sale.customerPhone}`, 20, 96);
  if (sale.customerEmail) {
    doc.text(`Email: ${sale.customerEmail}`, 20, 101);
  }
  
  // Items table
  const tableData = sale.items.map(item => [
    item.product.name,
    item.quantity.toString(),
    `Rs ${item.product.price.toFixed(2)}`,
    `Rs ${item.subtotal.toFixed(2)}`
  ]);
  
  autoTable(doc, {
    head: [['Item', 'Qty', 'Price (Rs)', 'Total (Rs)']],
    body: tableData,
    startY: 108,
    theme: 'striped',
    headStyles: { 
      fillColor: [37, 99, 235], 
      textColor: 255,
      fontStyle: 'bold',
    },
    columnStyles: {
      0: { cellWidth: 70 },
      1: { cellWidth: 30, halign: 'center' },
      2: { cellWidth: 40, halign: 'right' },
      3: { cellWidth: 40, halign: 'right' },
    },
    margin: { left: 20, right: 20 },
  });
  
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  
  // Totals
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Subtotal:', 120, finalY);
  doc.text(`Rs ${sale.subtotal.toFixed(2)}`, 170, finalY, { align: 'right' });
  
  doc.text('GST (10%):', 120, finalY + 7);
  doc.text(`Rs ${sale.tax.toFixed(2)}`, 170, finalY + 7, { align: 'right' });
  
  if (sale.discount > 0) {
    doc.text('Discount:', 120, finalY + 14);
    doc.text(`-Rs ${sale.discount.toFixed(2)}`, 170, finalY + 14, { align: 'right' });
  }
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('TOTAL:', 120, finalY + 25);
  doc.text(`Rs ${sale.total.toFixed(2)}`, 170, finalY + 25, { align: 'right' });
  
  // Payment info
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Payment Method: ${sale.paymentMethod === 'cash' ? 'Cash / نقدی' : 
    sale.paymentMethod === 'card' ? 'Card / کارڈ' : 'Mobile Payment / موبائل ادائیگی'}`, 20, finalY + 35);
  doc.text(`Status: ${sale.paymentStatus === 'paid' ? 'Paid / ادا شدہ' : 'Pending / زیر التواء'}`, 20, finalY + 40);
  
  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('Thank you for your purchase! | خریداری کا شکریہ', 105, finalY + 55, { align: 'center' });
  doc.text('Please come again | دوبارہ تشریف لائیں', 105, finalY + 60, { align: 'center' });
  doc.text('For support: support@propos.pk', 105, finalY + 68, { align: 'center' });
  
  // Save the PDF
  doc.save(`receipt-${sale.billNumber}.pdf`);
};

export const printReceipt = (sale: Sale): void => {
  const receiptHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Receipt ${sale.billNumber}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Courier New', monospace;
          width: 300px;
          margin: 0 auto;
          padding: 20px;
          background: white;
        }
        .header { text-align: center; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 1px dashed #ccc; }
        .store-name { font-size: 18px; font-weight: bold; margin-bottom: 5px; }
        .store-info { font-size: 10px; color: #666; }
        .receipt-title { font-size: 14px; font-weight: bold; margin: 10px 0; text-align: center; }
        .info-row { font-size: 10px; margin-bottom: 3px; }
        .section-title { font-weight: bold; margin: 10px 0 5px 0; font-size: 11px; }
        .items { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 10px; }
        .items th, .items td { padding: 5px; text-align: left; border-bottom: 1px dotted #eee; }
        .items th { border-bottom: 1px solid #333; }
        .total { margin-top: 10px; padding-top: 10px; border-top: 1px dashed #ccc; }
        .total-row { display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 10px; }
        .grand-total { font-weight: bold; font-size: 12px; margin-top: 10px; padding-top: 5px; border-top: 1px solid #333; }
        .footer { text-align: center; margin-top: 20px; padding-top: 10px; border-top: 1px dashed #ccc; font-size: 9px; color: #666; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="store-name">📚👕 ProPOS</div>
        <div class="store-info">Book Store & Dressing Shop</div>
        <div class="store-info">123 Main Boulevard, Gulberg, Lahore</div>
        <div class="store-info">Tel: +92 300 1234567</div>
        <div class="store-info">NTN: 1234567-8</div>
      </div>
      
      <div class="receipt-title">SALES RECEIPT / رسید فروش</div>
      
      <div class="info-row"><strong>Bill No:</strong> ${sale.billNumber}</div>
      <div class="info-row"><strong>Date:</strong> ${format(new Date(sale.createdAt), 'dd/MM/yyyy hh:mm a')}</div>
      <div class="info-row"><strong>Cashier:</strong> ${sale.cashierName}</div>
      
      <div class="section-title">Customer Information</div>
      <div class="info-row"><strong>Name:</strong> ${sale.customerName}</div>
      <div class="info-row"><strong>Phone:</strong> ${sale.customerPhone}</div>
      ${sale.customerEmail ? `<div class="info-row"><strong>Email:</strong> ${sale.customerEmail}</div>` : ''}
      
      <div class="section-title">Items Purchased</div>
      <table class="items">
        <thead>
          <tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th> </tr>
        </thead>
        <tbody>
          ${sale.items.map(item => `
            <tr>
              <td>${item.product.name}</td>
              <td style="text-align:center">${item.quantity}</td>
              <td style="text-align:right">Rs ${item.product.price.toFixed(2)}</td>
              <td style="text-align:right">Rs ${item.subtotal.toFixed(2)}</td>
            </tr>
            ${item.product.category === 'book' && item.product.author ? 
              `<tr><td colspan="4" style="font-size:8px; color:#666; padding-top:0">By: ${item.product.author}</td></tr>` : 
              item.product.brand ? 
              `<tr><td colspan="4" style="font-size:8px; color:#666; padding-top:0">${item.product.brand} | ${item.product.color} | ${item.product.size}</td></tr>` : ''
            }
          `).join('')}
        </tbody>
      </table>
      
      <div class="total">
        <div class="total-row">
          <span>Subtotal:</span>
          <span>Rs ${sale.subtotal.toFixed(2)}</span>
        </div>
        <div class="total-row">
          <span>GST (10%):</span>
          <span>Rs ${sale.tax.toFixed(2)}</span>
        </div>
        ${sale.discount > 0 ? `
        <div class="total-row">
          <span>Discount:</span>
          <span>-Rs ${sale.discount.toFixed(2)}</span>
        </div>
        ` : ''}
        <div class="grand-total">
          <span>TOTAL / کل:</span>
          <span>Rs ${sale.total.toFixed(2)}</span>
        </div>
      </div>
      
      <div class="info-row"><strong>Payment Method:</strong> ${sale.paymentMethod === 'cash' ? 'Cash / نقدی' : 
        sale.paymentMethod === 'card' ? 'Card / کارڈ' : 'Mobile Payment / موبائل ادائیگی'}</div>
      
      <div class="footer">
        <p>Thank you for your purchase! / خریداری کا شکریہ</p>
        <p>Please come again / دوبارہ تشریف لائیں</p>
        <p>⭐ Rate us 5 stars ⭐</p>
        <p style="font-size:8px">Support: support@propos.pk</p>
      </div>
    </body>
    </html>
  `;
  
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(receiptHTML);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  }
};