import { useState } from 'react'
import { UploadCloud } from 'lucide-react'
import { useAuth } from '../state/useAuth.js'

const emptyBusiness = {
  name: '',
  gstNumber: '',
  address: '',
  phone: '',
  logo: '',
}

export function BusinessSetup() {
  const { business, updateBusiness, user } = useAuth()
  const [form, setForm] = useState(business ?? emptyBusiness)
  const [isSaved, setSaved] = useState(false)
  const isStaff = user?.role === 'staff'

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0]

    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setForm((current) => ({ ...current, logo: reader.result }))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isStaff) {
      return
    }

    updateBusiness(form)
    setSaved(true)
  }

  return (
    <main className="page-content">
      <section className="section-heading">
        <div>
          <p className="eyebrow">Business profile setup</p>
          <h1>Store identity</h1>
          <p>Keep the core legal and contact details ready before adding business modules.</p>
        </div>
        {isStaff && <span className="notice-pill">Staff can view profile details</span>}
      </section>

      <form className="profile-form" onSubmit={handleSubmit}>
        <section className="profile-card logo-card">
          <div className="logo-preview">{form.logo ? <img src={form.logo} alt="" /> : <UploadCloud size={34} />}</div>
          <div>
            <h3>Logo Upload</h3>
            <p>Use a square mark for invoices, receipts, and future customer documents.</p>
          </div>
          <label className={`upload-button ${isStaff ? 'is-disabled' : ''}`}>
            Choose logo
            <input type="file" accept="image/*" onChange={handleLogoChange} disabled={isStaff} />
          </label>
        </section>

        <section className="profile-card form-grid">
          <label>
            Business Name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Sharma General Store"
              disabled={isStaff}
              required
            />
          </label>
          <label>
            GST Number
            <input
              value={form.gstNumber}
              onChange={(event) => setForm({ ...form, gstNumber: event.target.value.toUpperCase() })}
              placeholder="27ABCDE1234F1Z5"
              disabled={isStaff}
            />
          </label>
          <label>
            Phone
            <input
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              placeholder="+91 98765 43210"
              disabled={isStaff}
              required
            />
          </label>
          <label className="span-2">
            Address
            <textarea
              value={form.address}
              onChange={(event) => setForm({ ...form, address: event.target.value })}
              placeholder="Shop number, street, city, state, pincode"
              disabled={isStaff}
              rows={4}
              required
            />
          </label>
        </section>

        <div className="form-actions">
          {isSaved && <span className="save-state">Business profile saved</span>}
          <button className="primary-button" type="submit" disabled={isStaff}>
            Save business profile
          </button>
        </div>
      </form>
    </main>
  )
}
