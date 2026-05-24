import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: BarberShop,
})

function formatDate(dateString: string): string {
  const parts = dateString.split('-')
  return `${parts[2]}/${parts[1]}/${parts[0]}`
}

function getBookedSlots(): Record<string, string[]> {
  if (typeof window === 'undefined') return {}
  return JSON.parse(localStorage.getItem('bookedSlots') || '{}')
}

function saveBookedSlot(date: string, hour: string): void {
  const bookedSlots = getBookedSlots()
  if (!bookedSlots[date]) bookedSlots[date] = []
  bookedSlots[date].push(hour)
  localStorage.setItem('bookedSlots', JSON.stringify(bookedSlots))
}

function getAvailableHours(day: string, date: string): string[] {
  let end = 20
  if (day === 'ה') end = 22
  if (day === 'ו') end = 12

  const takenHours = getBookedSlots()[date] || []
  const hours: string[] = []

  for (let h = 9; h < end; h++) {
    for (const min of ['00', '30']) {
      const time = `${h.toString().padStart(2, '0')}:${min}`
      if (!takenHours.includes(time)) hours.push(time)
    }
  }
  return hours
}

const DAY_OPTIONS = [
  { value: 'א', label: "יום א׳ (ראשון)" },
  { value: 'ב', label: "יום ב׳ (שני)" },
  { value: 'ג', label: "יום ג׳ (שלישי)" },
  { value: 'ד', label: "יום ד׳ (רביעי)" },
  { value: 'ה', label: "יום ה׳ (חמישי)" },
  { value: 'ו', label: "יום ו׳ (שישי)" },
]

function BarberShop() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [day, setDay] = useState('')
  const [hour, setHour] = useState('')
  const [availableHours, setAvailableHours] = useState<string[]>([])

  const refreshHours = useCallback(() => {
    if (day && date) {
      setAvailableHours(getAvailableHours(day, date))
      setHour('')
    } else {
      setAvailableHours([])
    }
  }, [day, date])

  useEffect(() => {
    refreshHours()
  }, [refreshHours])

  function bookAppointment() {
    if (!name || !phone || !date || !day || !hour) {
      alert('מלא את כל הפרטים')
      return
    }

    saveBookedSlot(date, hour)

    const formattedDate = formatDate(date)
    const message = `נקבע תור חדש ב-O.S Barbershop

שם: ${name}
טלפון: ${phone}
תאריך: ${formattedDate}
יום: ${day}
שעה: ${hour}

תודה שיצרת קשר עם O.S Barbershop - אופק שילואן.

ניתן ליצור קשר עם המספר - 0508857222

ניתן גם לקבוע תור בקליק דרך הקישור -
https://ofeksbarbershop.netlify.app`

    window.open(
      `https://wa.me/972508857222?text=${encodeURIComponent(message)}`,
      '_blank'
    )

    refreshHours()
    alert('התור נשמר בהצלחה')
  }

  return (
    <>
      <header>
        <h1>O S BarberShop</h1>
        <nav>
          <a href="#home">בית</a>
          <a href="#booking">קביעת תור</a>
          <a href="#prices">מחירון</a>
          <a href="#reviews">חוות דעת</a>
          <a href="#hours">שעות פעילות</a>
          <a href="#about">עליי</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <h2>O S BarberShop</h2>
        <p>סטייל • דיוק • שירות ברמה גבוהה</p>
        <div className="buttons">
          <a className="btn" href="tel:0508857222">📞 התקשר</a>
          <a
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
            href="https://waze.com/ul?q=הרקפת%202%20קריית%20אונו"
          >
            📍 Waze
          </a>
          <a
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.instagram.com/o.sh_barber?igsh=MTR0dTBjN3J3czd2OA=="
          >
            📸 Instagram
          </a>
        </div>
      </section>

      <section id="booking" style={{ paddingTop: '60px' }}>
        <h2 className="section-title">קביעת תור</h2>
        <div className="card booking">
          <input
            id="name"
            type="text"
            placeholder="שם מלא"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            id="phone"
            type="tel"
            placeholder="טלפון"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <select
            id="day"
            value={day}
            onChange={(e) => setDay(e.target.value)}
          >
            <option value="">בחר יום</option>
            {DAY_OPTIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
          <select
            id="hour"
            value={hour}
            onChange={(e) => setHour(e.target.value)}
          >
            <option value="">בחר שעה</option>
            {availableHours.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <button
            className="btn"
            style={{ width: '100%' }}
            onClick={bookAppointment}
          >
            אשר תור ב-WhatsApp
          </button>
        </div>
      </section>

      <section id="prices">
        <h2 className="section-title">מחירון</h2>
        <div className="card">💈 תספורת גבר + זקן — 60₪</div>
      </section>

      <section id="reviews">
        <h2 className="section-title">חוות דעת</h2>
        <div className="card review">
          ⭐⭐⭐⭐⭐<br />
          "ספר מקצועי בטירוף, עבודה מדויקת"
        </div>
        <div className="card review">
          ⭐⭐⭐⭐⭐<br />
          "יצאתי מרוצה מאוד, יחס אישי"
        </div>
        <div className="card review">
          ⭐⭐⭐⭐⭐<br />
          "אווירה טובה ותספורת ברמה"
        </div>
      </section>

      <section id="hours">
        <h2 className="section-title">שעות פעילות</h2>
        <div className="card">א׳–ד׳: 09:00–20:00</div>
        <div className="card">ה׳: 09:00–22:00</div>
        <div className="card">ו׳: 09:00–12:00</div>
        <div className="card">שבת: ❌ סגור</div>
      </section>

      <section id="about">
        <h2 className="section-title">קצת עליי</h2>
        <div className="card">
          אני אופק שילואן, בן 23, ספר כבר 6 שנים.
          <br />
          אני משקיע זמן, דיוק וסטייל כדי שכל לקוח ייצא חד, מסודר ומרוצה.
        </div>
      </section>

      <footer>
        <p>© 2025 O S BarberShop — כל הזכויות שמורות</p>
        <p style={{ marginTop: '8px' }}>
          <a href="tel:0508857222" style={{ color: 'orange', textDecoration: 'none' }}>
            050-885-7222
          </a>
        </p>
      </footer>
    </>
  )
}
