import React from "react";
import "../styles/InviteNote.css";

function InviteNote() {
    return (
      <section id="invite-note">
        <div className="invite-note-wrapper">
          <h5>An Invitation from:</h5>
          <h2>The Family of Gattu Alhaj Amanulah(Late)</h2>

          {/* <h5 className="address mb-3">
                    Proprietor: Mohammed Ali Jewellers,
                    <br /> Shroff Bazaar, Adoni.
                </h5> */}
          <h5 className="address mb-3">
            Yemmiganur,
            <br /> Kurnool Dist.,
            <br /> AP - 518 360.
          </h5>
          <p className="address">
            Contact: <br />
            {/* +91 99635 41902, <br />
                    +91 97044 49724, <br /> */}
            +91 81848 89198.
          </p>
        </div>
      </section>
    );
}

export default InviteNote;
