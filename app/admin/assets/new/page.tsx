import AssetForm from "../AssetForm";

export default function NewAssetPage() {
  return (
    <div style={{ padding: "32px 32px", maxWidth: "760px" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: "0 0 4px 0" }}>
          Add Asset
        </h1>
        <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
          Fill in the details to add a new brand asset to the library.
        </p>
      </div>
      <AssetForm />
    </div>
  );
}
