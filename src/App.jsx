import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const API_URL =
  "https://script.google.com/macros/s/AKfycbxi37Hjs43fP2wAER8XVGXBVDlhIKSYouD7aWwYV70yXdMhDr2mZQqGc6hDh74gOSJr/exec";

export default function TicketDiscussion() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState("");
  const [statusFilter, setStatusFilter] = useState("Open");

  const [fields, setFields] = useState({
    engineer: "",
    pickup: "",
    description: "",
    status: "",
  });

  /* ---------------- FETCH TICKETS ---------------- */
  useEffect(() => {
    fetch(`${API_URL}?action=getTickets&status=${statusFilter}`)
      .then((res) => res.json())
      .then(setTickets)
      .catch(console.error);
  }, [statusFilter]);

  /* ---------------- INPUT HANDLER ---------------- */
  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  /* ---------------- SUBMIT ---------------- */
  const submitData = () => {
    if (!selectedTicket) {
      alert("Please select a ticket");
      return;
    }

    fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        action: "saveTicket",
        ticket: selectedTicket,
        values: [
          fields.engineer,
          fields.pickup,
          fields.description,
          fields.status,
        ],
      }),
    })
      .then((res) => res.json())
      .then((r) => alert(r.msg))
      .catch(console.error);
  };

  return (
    <div className="app-wrapper">
      <nav className="navbar navbar-dark custom-navbar">
        <div className="container">
          <span className="navbar-brand fw-bold">🎫 Ticket Discussion</span>
        </div>
      </nav>

      <main className="content-center">
        <div className="ticket-card">
          <div className="card-header-custom">
            <h4 className="mb-0">Ticket Discussion</h4>
            <small>Open / WIP Tickets</small>
          </div>

          <div className="card-body-custom">

            {/* STATUS FILTER */}
            <label className="form-label text-white">Filter Status</label>
            <select
              className="form-select mb-3"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="Open">Open</option>
              <option value="WIP">WIP</option>
            </select>

            {/* TICKET DROPDOWN */}
            <label className="form-label text-white">Ticket Number</label>
            <select
              className="form-select mb-3"
              value={selectedTicket}
              onChange={(e) => setSelectedTicket(e.target.value)}
            >
              <option value="">Select Ticket</option>
              {tickets.map((t, i) => (
                <option key={i} value={t.ticket}>
                  {t.ticket}
                </option>
              ))}
            </select>

            {selectedTicket && (
              <>
                <input
                  name="engineer"
                  className="form-control mb-3"
                  placeholder="Engineer Name"
                  onChange={handleChange}
                />

                <input
                  type="datetime-local"
                  name="pickup"
                  className="form-control mb-3"
                  onChange={handleChange}
                />

                <input
                  name="description"
                  className="form-control mb-3"
                  placeholder="Description"
                  onChange={handleChange}
                />

                <select
                  name="status"
                  className="form-select mb-3"
                  onChange={handleChange}
                >
                  <option value="">Select Status</option>
                  <option value="WIP">WIP</option>
                  <option value="Closed">Closed</option>
                </select>
              </>
            )}

            <button
              className="btn-submit"
              disabled={!selectedTicket}
              onClick={submitData}
            >
              Submit Ticket
            </button>
          </div>
        </div>
      </main>

      <footer className="custom-footer">
        © 2026 Developed By Chandan
      </footer>

      <style>{css}</style>
    </div>
  );
}

/* ---------------- CSS ---------------- */
const css = `
.app-wrapper{min-height:100vh;display:flex;flex-direction:column;
background:linear-gradient(135deg,#667eea,#764ba2)}
.custom-navbar{background:rgba(0,0,0,0.4)}
.content-center{flex:1;display:flex;justify-content:center;align-items:center}
.ticket-card{max-width:420px;width:100%;background:rgba(255,255,255,0.15);
backdrop-filter:blur(18px);border-radius:20px;box-shadow:0 25px 60px rgba(0,0,0,.35)}
.card-header-custom{padding:16px;text-align:center;
background:linear-gradient(135deg,#43cea2,#185a9d);color:white}
.card-body-custom{padding:25px}
.btn-submit{width:100%;padding:12px;border-radius:12px;
background:linear-gradient(135deg,#ff9966,#ff5e62);border:none;color:white}
.custom-footer{text-align:center;padding:12px;background:rgba(0,0,0,.35);color:#eee}
`;



























// import { useEffect, useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";

// const API_URL =
//   "https://script.google.com/macros/s/AKfycbzJVxxbca9eQdkOzdrdfQdJYRyLjZaBS9PUqzy9DLsOOCz2xVDwYmZttIdMIjygb45a/exec";

// export default function TicketDiscussion() {
//   const [tickets, setTickets] = useState([]);
//   const [selectedTicket, setSelectedTicket] = useState("");
//   const [fields, setFields] = useState({
//     engineer: "",
//     pickup: "",
//     description: "",
//     number: "",
//   });

//   /* ---------------- FETCH & FILTER TICKETS ---------------- */
//   useEffect(() => {
//     fetch(`${API_URL}?action=getTickets`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.table(data);

//         const openTickets = data.filter((t) => {
//           const status =
//             t.status ||
//             t.Status ||
//             t.STATUS ||
//             t.ticketStatus ||
//             "";

//           return status.toString().trim().toLowerCase() !== "closed";
//         });

//         setTickets(openTickets);
//       })
//       .catch(console.error);
//   }, []);

//   /* ---------------- HANDLE INPUT ---------------- */
//   const handleChange = (e) => {
//     setFields({ ...fields, [e.target.name]: e.target.value });
//   };

//   /* ---------------- SUBMIT DATA ---------------- */
//   const submitData = () => {
//     if (!selectedTicket) {
//       alert("Please select a ticket");
//       return;
//     }

//     fetch(API_URL, {
//       method: "POST",
//       body: JSON.stringify({
//         action: "saveTicket",
//         ticket: selectedTicket,
//         values: Object.values(fields),
//       }),
//     })
//       .then((res) => res.json())
//       .then((r) => alert(r.msg))
//       .catch(console.error);
//   };

//   return (
//     <div className="app-wrapper">

//       {/* NAVBAR */}
//       <nav className="navbar navbar-dark custom-navbar">
//         <div className="container">
//           <span className="navbar-brand fw-bold">
//             🎫 Chandan Singh
//           </span>
//         </div>
//       </nav>

//       {/* CENTER CONTENT */}
//       <main className="content-center">
//         <div className="ticket-card">

//           {/* HEADER */}
//           <div className="card-header-custom">
//             <h4 className="mb-0">Ticket Discussion</h4>
//             <small>Open & Wip  Tickets </small>
//           </div>

//           {/* BODY */}
//           <div className="card-body-custom">
//             <div className="mb-3">
//               <label className="form-label text-white">
//                 Ticket Number
//               </label>

//               <select
//                 className="form-select"
//                 value={selectedTicket}
//                 onChange={(e) => setSelectedTicket(e.target.value)}
//               >
//                 <option value="">Select Ticket</option>

//                 {tickets.map((t, i) => {
//                   const ticketNo =
//                     t.ticket ||
//                     t.Ticket ||
//                     t.TICKET ||
//                     t.ticketNo ||
//                     t["Ticket No"] ||
//                     "";

//                   return (
//                     <option key={i} value={ticketNo}>
//                       {ticketNo}
//                     </option>
//                   );
//                 })}
//               </select>
//             </div>

//             {selectedTicket && (
//               <>
//                 <input
//                   name="engineer"
//                   className="form-control mb-3"
//                   placeholder="Engineer Name"
//                   value={fields.engineer}
//                   onChange={handleChange}
//                 />

//                 <input
//                   name="pickup"
//                   type="datetime-local"
//                   className="form-control mb-3"
//                   value={fields.pickup}
//                   onChange={handleChange}
//                 />

//                 <input
//                   name="description"
//                   className="form-control mb-3"
//                   placeholder="Issue Description"
//                   value={fields.description}
//                   onChange={handleChange}
//                 />

//                 <select
//                   name="number"
//                   className="form-select mb-3"
//                   value={fields.number}
//                   onChange={handleChange}
//                 >
//                   <option value="">Select Status</option>
//                   <option value="WIP">WIP</option>
//                   <option value="Closed">Closed</option>
//                 </select>

//               </>
//             )}

//             <button
//               className="btn-submit"
//               onClick={submitData}
//               disabled={!selectedTicket}
//             >
//               Submit Ticket
//             </button>
//           </div>
//         </div>
//       </main>

//       {/* FOOTER */}
//       <footer className="custom-footer">
//         © 2026 Developed By ( Chandan )  
//       </footer>

//       <style>{css}</style>
//     </div>
//   );
// }

// /* ---------------- STYLES ---------------- */
// const css = `
// .app-wrapper {
//   min-height:100vh;
//   display:flex;
//   flex-direction:column;
//   background:linear-gradient(135deg,#667eea,#764ba2);
//   font-family:Segoe UI,sans-serif;
// }

// /* NAVBAR */
// .custom-navbar {
//   background:rgba(0,0,0,0.4);
//   backdrop-filter:blur(10px);
// }

// /* CENTER */
// .content-center {
//   flex:1;
//   display:flex;
//   justify-content:center;
//   align-items:center;
//   padding:20px;
// }

// /* CARD */
// .ticket-card {
//   width:100%;
//   max-width:420px;
//   background:rgba(255,255,255,0.15);
//   backdrop-filter:blur(18px);
//   border-radius:20px;
//   box-shadow:0 25px 60px rgba(0,0,0,0.35);
//   overflow:hidden;
// }

// /* HEADER */
// .card-header-custom {
//   padding:18px;
//   text-align:center;
//   background:linear-gradient(135deg,#43cea2,#185a9d);
//   color:white;
// }

// /* BODY */
// .card-body-custom {
//   padding:25px;
// }

// .form-control, .form-select {
//   border-radius:10px;
// }

// /* BUTTON */
// .btn-submit {
//   width:100%;
//   padding:12px;
//   border-radius:12px;
//   background:linear-gradient(135deg,#ff9966,#ff5e62);
//   border:none;
//   color:white;
//   font-weight:600;
// }

// .btn-submit:disabled {
//   opacity:0.6;
//   cursor:not-allowed;
// }

// /* FOOTER */
// .custom-footer {
//   padding:12px;
//   text-align:center;
//   background:rgba(0,0,0,0.35);
//   color:#eee;
//   font-size:14px;
// }
// `;
