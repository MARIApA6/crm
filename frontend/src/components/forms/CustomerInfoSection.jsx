export default function CustomerInfoSection() {
    return (
        <div className="customer-info-section">
            <h3>Customer Info</h3>
            <div className="customer-info-fields">
                <input
                    value={values}
                    className="form-field"
                    placeholder="First Name"
                    name="firstName"
                    type="text" />
            </div>
        </div>
    );
}