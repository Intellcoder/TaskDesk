import { useState, useRef } from "react";
import { IoSettingsOutline } from "react-icons/io5";
import { BiChevronLeft } from "react-icons/bi";
import QRCode from "qrcode";
import jsPDF from "jspdf";
import { supabase } from "../utils/superbaseClient"; // Supabase client
import logoUrl from "../assets/taskdesklogo.png";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const TaxCalculator = () => {
  const [ownerName, setOwnerName] = useState("");
  const [propertyId, setPropertyId] = useState("");
  const [tinNumber, setTinNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [revenue, setRevenue] = useState("");
  const [taxRate, setTaxRate] = useState("");
  const [taxAmount, setTaxAmount] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [receiptId, setReceiptId] = useState<string | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  const receiptRef = useRef<HTMLDivElement>(null);

  // 1️⃣ Calculate Tax and generate receipt ID & QR
  const calculateTax = () => {
    if (!ownerName || !propertyId || !phone || !revenue || !taxRate) {
      setError("All fields are required");
      return;
    }
    if (Number(taxRate) > 100) {
      setError("Tax rate cannot exceed 100%");
      return;
    }

    setError("");
    const tax = (Number(revenue) * Number(taxRate)) / 100;
    setTaxAmount(tax);

    const id = `TD-${Date.now()}`;
    setReceiptId(id);

    const verificationUrl = `https://taskdesk.gov/verify?receiptId=${id}`;
    QRCode.toDataURL(verificationUrl).then(setQrCodeUrl);
  };

  // 2️⃣ Save Tax Record to Supabase
  const saveTaxRecord = async () => {
    if (taxAmount === null || !receiptId) return;

    const { data, error } = await supabase.from("tax_records").insert([
      {
        owner_name: ownerName,
        property_id: propertyId,
        tin_number: tinNumber,
        phone,
        revenue: Number(revenue),
        tax_rate: Number(taxRate),
        tax_amount: taxAmount,
        receipt_id: receiptId,
        agent_id: "AGENT_001",
      },
    ]);

    if (error) console.error("Error saving record:", error);
    else {
      toast.success("Record Saved");
      console.log("Record saved:", data);
    }
  };

  // 3️⃣ Download PDF (viewable immediately)
  const downloadPDF = () => {
    if (!receiptId || !taxAmount) return;

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });

    pdf.addImage(logoUrl, "PNG", 15, 15, 60, 60);
    pdf.setFontSize(20);
    pdf.text("TaskDesk Tax Receipt", 210, 40, { align: "center" });
    pdf.setFontSize(10);
    pdf.text(`Receipt ID: ${receiptId}`, 15, 90);
    pdf.text(`Date: ${new Date().toLocaleDateString()}`, 15, 105);
    pdf.line(15, 115, 580, 115);

    pdf.setFontSize(12);
    pdf.text("Property Owner Details", 15, 130);
    pdf.setFontSize(10);
    pdf.text(`Owner Name: ${ownerName}`, 15, 145);
    pdf.text(`Property: ${propertyId}`, 15, 160);
    pdf.text(`TIN Number: ${tinNumber}`, 15, 175);
    pdf.text(`Phone: ${phone}`, 15, 190);

    pdf.line(15, 200, 580, 200);
    pdf.setFontSize(12);
    pdf.text("Tax Breakdown", 15, 215);
    pdf.setFontSize(10);
    pdf.text(`Revenue: ₦${Number(revenue).toLocaleString()}`, 15, 230);
    pdf.text(`Tax Rate: ${taxRate}%`, 15, 245);
    pdf.setFontSize(14);
    pdf.text(`Tax Paid: ₦${taxAmount.toLocaleString()}`, 15, 265);

    pdf.setFontSize(10);
    pdf.text("Collected By:", 15, 285);
    pdf.text("Agent ID: AGENT_001", 15, 300);

    if (qrCodeUrl) {
      pdf.addImage(qrCodeUrl, "PNG", 450, 230, 100, 100);
      pdf.setFontSize(8);
      pdf.text("Scan to verify receipt", 450, 340);
    }

    pdf.setFontSize(8);
    pdf.text(
      "This receipt is system-generated and verifiable online.",
      210,
      780,
      { align: "center" }
    );

    // Open PDF in new tab for preview
    const pdfBlob = pdf.output("bloburl");
    window.open(pdfBlob, "_blank");

    // Trigger download
    pdf.save(`TaskDesk_Receipt_${receiptId}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-white shadow">
        <Link to={"/dashboard"}>
          <BiChevronLeft size={28} className="text-blue-600 cursor-pointer" />
        </Link>
        <h1 className="text-lg font-semibold">Calculate Taxes</h1>
        <IoSettingsOutline size={24} className="text-blue-600 cursor-pointer" />
      </div>

      <div className="flex flex-col lg:flex-row justify-center gap-6 m-4">
        {/* Input Form */}
        <div className="bg-white rounded-2xl p-6 shadow w-full lg:w-[45%] flex flex-col">
          <h2 className="text-xl font-semibold mb-4">Property Owner Details</h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4">
              {error}
            </div>
          )}

          <input
            type="text"
            placeholder="Owner Full Name"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            className="w-full p-3 border rounded-xl mb-3"
          />
          <input
            type="text"
            placeholder="Property ID/Address"
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            className="w-full p-3 border rounded-xl mb-3"
          />
          <input
            type="text"
            placeholder="TIN Number"
            value={tinNumber}
            onChange={(e) => setTinNumber(e.target.value)}
            className="w-full p-3 border rounded-xl mb-3"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 border rounded-xl mb-4"
          />

          <h2 className="text-xl font-semibold mb-3">Tax Information</h2>
          <input
            type="number"
            placeholder="Total Revenue (₦)"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            className="w-full p-3 border rounded-xl mb-3"
          />
          <input
            type="number"
            placeholder="Tax Rate (%)"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
            className="w-full p-3 border rounded-xl mb-4"
          />

          <button
            onClick={calculateTax}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium mb-4"
          >
            Calculate Tax
          </button>

          {taxAmount !== null && (
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-gray-600">Tax Amount</p>
              <p className="text-2xl font-bold text-blue-700 mb-2">
                ₦ {taxAmount.toLocaleString()}
              </p>

              <button
                onClick={saveTaxRecord}
                className="w-full bg-indigo-600 text-white py-2 rounded-xl mb-2"
              >
                Save Record
              </button>

              <button
                onClick={downloadPDF}
                className="w-full bg-green-600 text-white py-2 rounded-xl"
              >
                View & Download PDF
              </button>
            </div>
          )}
        </div>

        {/* Receipt Preview */}
        {taxAmount !== null && (
          <div
            ref={receiptRef}
            className="bg-white rounded-2xl shadow p-6 w-full lg:w-[50%] text-black"
          >
            <div className="flex justify-between items-center mb-4">
              <img src={logoUrl} alt="TaskDesk Logo" className="w-24 h-auto" />
              <div className="text-right">
                <p className="text-sm text-gray-700">Receipt ID: {receiptId}</p>
                <p className="text-sm text-gray-700">
                  Date: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>

            <hr className="my-2 border-gray-300" />

            <h3 className="text-lg font-semibold mb-2">
              Property Owner Details
            </h3>
            <p>
              <b>Owner:</b> {ownerName}
            </p>
            <p>
              <b>Property:</b> {propertyId}
            </p>
            <p>
              <b>TIN:</b> {tinNumber}
            </p>
            <p>
              <b>Phone:</b> {phone}
            </p>

            <hr className="my-2 border-gray-300" />

            <h3 className="text-lg font-semibold mb-2">Tax Breakdown</h3>
            <p>
              <b>Revenue:</b> ₦{Number(revenue).toLocaleString()}
            </p>
            <p>
              <b>Tax Rate:</b> {taxRate}%
            </p>
            <p className="text-lg font-bold">
              <b>Tax Paid:</b> ₦{taxAmount.toLocaleString()}
            </p>

            <hr className="my-2 border-gray-300" />

            <h3 className="text-lg font-semibold mb-2">Collected By</h3>
            <p>Agent ID: AGENT_001</p>

            {qrCodeUrl && (
              <div className="mt-4 flex items-center gap-2">
                <img src={qrCodeUrl} alt="QR Code" className="w-24 h-24" />
                <p className="text-xs text-gray-500">Scan to verify receipt</p>
              </div>
            )}

            <p className="text-xs text-gray-500 mt-4">
              This receipt is system-generated and verifiable online.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaxCalculator;
