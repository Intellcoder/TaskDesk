import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import { BiChevronLeft } from "react-icons/bi";
import { Link } from "react-router-dom";
import { supabase } from "../utils/superbaseClient";

type ReceiptType = {
  id: string;
  ownerName: string;
  propertyId: string;
  tinNumber: string;
  phone: string;
  revenue: number;
  taxRate: number;
  taxAmount: number;
  agentId: string;
  date: string;
};

const Receipts = () => {
  const [receipts, setReceipts] = useState<ReceiptType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedReceipt, setSelectedReceipt] = useState<ReceiptType | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const fetchReceipts = async () => {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("tax_records")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching receipts:", error);
        setError("Failed to load receipts.");
      } else if (data) {
        const mapped = data.map((r) => ({
          id: r.receipt_id,
          ownerName: r.owner_name,
          propertyId: r.property_id,
          tinNumber: r.tin_number,
          phone: r.phone,
          revenue: r.revenue,
          taxRate: r.tax_rate,
          taxAmount: r.tax_amount,
          agentId: r.agent_id,
          date: r.created_at,
        }));
        setReceipts(mapped);
      }
      setLoading(false);
    };

    fetchReceipts();
  }, []);

  const openModal = (receipt: ReceiptType) => {
    setSelectedReceipt(receipt);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedReceipt(null);
  };

  const downloadPDF = async (receipt: ReceiptType) => {
    const doc = new jsPDF();

    const qrDataUrl = await QRCode.toDataURL(
      `https://taskdesk.gov/verify?receiptId=${receipt.id}`
    );

    doc.setFontSize(18);
    doc.text("TaskDesk Tax Receipt", 105, 25, { align: "center" });

    doc.setFontSize(10);
    doc.text(`Receipt ID: ${receipt.id}`, 15, 45);
    doc.text(`Date: ${new Date(receipt.date).toLocaleDateString()}`, 15, 52);

    doc.line(15, 58, 195, 58);

    doc.setFontSize(12);
    doc.text("Property Owner Details", 15, 68);
    doc.setFontSize(10);
    doc.text(`Owner: ${receipt.ownerName}`, 15, 76);
    doc.text(`Property: ${receipt.propertyId}`, 15, 82);
    doc.text(`TIN: ${receipt.tinNumber}`, 15, 88);
    doc.text(`Phone: ${receipt.phone}`, 15, 94);

    doc.line(15, 100, 195, 100);
    doc.setFontSize(12);
    doc.text("Tax Breakdown", 15, 110);
    doc.setFontSize(10);
    doc.text(`Revenue: ₦${receipt.revenue.toLocaleString()}`, 15, 118);
    doc.text(`Tax Rate: ${receipt.taxRate}%`, 15, 124);
    doc.setFontSize(14);
    doc.text(`Tax Paid: ₦${receipt.taxAmount.toLocaleString()}`, 15, 134);

    doc.setFontSize(10);
    doc.text("Collected By:", 15, 148);
    doc.text(`Agent ID: ${receipt.agentId}`, 15, 154);

    doc.addImage(qrDataUrl, "PNG", 150, 110, 40, 40);
    doc.setFontSize(8);
    doc.text("Scan to verify receipt", 150, 155);

    doc.setFontSize(8);
    doc.text(
      "This receipt is system-generated and verifiable online.",
      105,
      285,
      { align: "center" }
    );

    doc.save(`TaskDesk_Receipt_${receipt.id}.pdf`);
  };

  if (loading) return <div className="p-6">Loading receipts...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex">
        <Link to={"/dashboard"}>
          <BiChevronLeft size={"35px"} className="text-primary" />
        </Link>
        <h1 className="text-2xl font-bold mb-6 ml-4">Receipts</h1>
      </div>

      {receipts.length === 0 ? (
        <p>No receipts found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl shadow">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="p-3 text-left">Receipt ID</th>
                <th className="p-3 text-left">Owner</th>
                <th className="p-3 text-left">Property</th>
                <th className="p-3 text-left">Tax Paid</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {receipts.map((r) => (
                <tr key={r.id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3">{r.id}</td>
                  <td className="p-3">{r.ownerName}</td>
                  <td className="p-3">{r.propertyId}</td>
                  <td className="p-3">₦{r.taxAmount.toLocaleString()}</td>
                  <td className="p-3">
                    {new Date(r.date).toLocaleDateString()}
                  </td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => openModal(r)}
                      className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
                    >
                      View
                    </button>
                    <button
                      onClick={() => downloadPDF(r)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                    >
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalOpen && selectedReceipt && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4">Receipt Preview</h2>
            <p>
              <b>Receipt ID:</b> {selectedReceipt.id}
            </p>
            <p>
              <b>Owner:</b> {selectedReceipt.ownerName}
            </p>
            <p>
              <b>Property:</b> {selectedReceipt.propertyId}
            </p>
            <p>
              <b>TIN:</b> {selectedReceipt.tinNumber}
            </p>
            <p>
              <b>Phone:</b> {selectedReceipt.phone}
            </p>
            <hr className="my-2" />
            <p>
              <b>Revenue:</b> ₦{selectedReceipt.revenue.toLocaleString()}
            </p>
            <p>
              <b>Tax Rate:</b> {selectedReceipt.taxRate}%
            </p>
            <p>
              <b>Tax Paid:</b> ₦{selectedReceipt.taxAmount.toLocaleString()}
            </p>
            <hr className="my-2" />
            <p>
              <b>Date:</b> {new Date(selectedReceipt.date).toLocaleDateString()}
            </p>
            <p>
              <b>Agent ID:</b> {selectedReceipt.agentId}
            </p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => downloadPDF(selectedReceipt)}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Download PDF
              </button>
              <button
                onClick={closeModal}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Receipts;
