import { Step } from "@/components/Step";
import { Screenshot } from "@/components/Screenshot";

export default function Page() {
  return (
    <article className="content">
      <h2>Goal</h2>
      <p>
        Create a Fiori Launchpad tile that launches an SAP GUI Transaction
        (TCode), then assign that tile to users via a role.
      </p>

      <Step number={1} title="Open Fiori Launchpad Designer (Customizing)">
        <p>
          In your SAP system, open the Fiori Launchpad Designer in the
          customizing client. Use transaction <code>/UI2/FLPD_CUST</code> in
          SAP GUI, or navigate via your FLP administrator tools. This scope is
          for on-prem or embedded S/4HANA; for SAP BTP Launchpad Service, use
          the Content Manager instead.
        </p>
        <Screenshot
          caption="Launchpad Designer entry screen"
          hints={[
            "Top bar: Catalogs and Groups tabs",
            "Left: Catalog list (e.g., Z_* catalogs)",
            "Right: Tiles and Target Mappings sections",
          ]}
        />
      </Step>

      <Step number={2} title="Create (or choose) a Business Catalog">
        <p>
          In the <strong>Catalogs</strong> tab, create a new catalog (e.g.,
          <code>Z_FIN_AP</code>). Catalogs hold tiles and target mappings and
          are later assigned to roles.
        </p>
        <Screenshot
          caption="Create catalog"
          hints={[
            "Action: Create Catalog",
            "Fields: Title, ID (e.g., Z_*), Description",
            "Save the catalog",
          ]}
        />
      </Step>

      <Step number={3} title="Create Target Mapping for the TCode">
        <p>
          Within your catalog, go to <strong>Target Mappings</strong> and add a
          new mapping. Set:
        </p>
        <ul>
          <li>
            <strong>Semantic Object</strong>: a name representing the business
            object (e.g., <code>Transaction</code> or <code>FinanceDoc</code>)
          </li>
          <li>
            <strong>Action</strong>: a verb like <code>execute</code> or{" "}
            <code>display</code>
          </li>
          <li>
            <strong>Application Type</strong>: <em>Transaction</em> (SAP GUI
            for HTML)
          </li>
          <li>
            <strong>Transaction</strong>: your TCode (e.g.,{" "}
            <code>VA03</code>, <code>FB03</code>, etc.)
          </li>
          <li>
            <strong>System Alias</strong>: select the backend alias if
            applicable
          </li>
        </ul>
        <p>
          Save the mapping. This is what the tile will navigate to when
          clicked.
        </p>
        <Screenshot
          caption="Target Mapping for SAP GUI Transaction"
          hints={[
            "Semantic Object: Transaction",
            "Action: execute",
            "App Type: SAP GUI for HTML",
            "Transaction: VA03 (example)",
          ]}
        />
      </Step>

      <Step number={4} title="Create a Static Tile in the Catalog">
        <p>
          In <strong>Tiles</strong>, create a new <strong>Static Tile</strong>.
          Enter:
        </p>
        <ul>
          <li>
            <strong>Title</strong>: e.g., <code>Display Sales Order</code>
          </li>
          <li>
            <strong>Subtitle</strong>: optional helper text
          </li>
          <li>
            <strong>Icon</strong>: choose an SAP icon (e.g.,{" "}
            <code>sap-icon://document</code>)
          </li>
          <li>
            <strong>Navigation</strong>: set the{" "}
            <em>Semantic Object</em> and <em>Action</em> to exactly match the
            Target Mapping from Step 3
          </li>
        </ul>
        <p>
          Save. This links the tile to the target mapping for your TCode.
        </p>
        <Screenshot
          caption="Static Tile configuration"
          hints={[
            "Fields: Title, Subtitle, Icon",
            "Navigation: Semantic Object + Action",
            "Save tile",
          ]}
        />
      </Step>

      <Step number={5} title="Add the Tile to a Group (optional)">
        <p>
          Switch to the <strong>Groups</strong> tab, create a group (e.g.,
          <code>Z_FIN_AP_GROUP</code>), and add the tile you created to this
          group. Groups control which tiles users see on their FLP home.
        </p>
        <Screenshot
          caption="Group with assigned tile"
          hints={[
            "Create Group",
            "Add Tile: choose from catalog",
            "Tile appears under the group",
          ]}
        />
      </Step>

      <Step number={6} title="Assign Catalog (and Group) to a Role">
        <p>
          In transaction <code>PFCG</code> (Role Maintenance), open or create a
          business role. In the <strong>Menu</strong> tab, add{" "}
          <em>Fiori Launchpad Catalog</em> and (optionally){" "}
          <em>Fiori Launchpad Group</em> entries and select the items you
          created above.
        </p>
        <p>
          Generate authorizations and save the role. Assign the role to the
          target users.
        </p>
        <Screenshot
          caption="PFCG role: add catalog and group"
          hints={[
            "Menu tab: Add -> SAP Fiori Launchpad Catalog",
            "Add -> SAP Fiori Launchpad Group",
            "User tab: assign users",
          ]}
        />
      </Step>

      <Step number={7} title="Test in Fiori Launchpad">
        <p>
          Have an assigned user log in to the Fiori Launchpad. The tile should
          appear (immediately if using a Group; otherwise available in the app
          finder). Clicking the tile launches SAP GUI for HTML for the TCode.
        </p>
        <Screenshot
          caption="Fiori Launchpad with the new tile"
          hints={[
            "Home group shows the tile",
            "Clicking navigates to GUI transaction",
            "Verify correct system alias/TCode",
          ]}
        />
      </Step>

      <Step number={8} title="Troubleshooting checks">
        <ul>
          <li>
            Tile present but navigation fails: verify <em>System Alias</em> is
            correct and RFC destinations work.
          </li>
          <li>
            Tile missing: confirm role contains the <em>catalog</em>, and group
            if you expect visibility on Home.
          </li>
          <li>
            Tile shows but opens blank: check UI theme or browser popup
            blockers; check SICF services for SAP GUI for HTML.
          </li>
          <li>
            After changes, clear caches if needed: <code>/UI2/INVALIDATE_CLIENT_CACHES</code>{" "}
            and <code>/UI2/INVALIDATE_GLOBAL_CACHES</code>.
          </li>
        </ul>
      </Step>
    </article>
  );
}

