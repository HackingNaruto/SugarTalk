"use client"

interface User {
  _id: string
  username: string
  avatar: string
}

interface Props {
  contacts: User[]
  selectedContact: User | null
  onSelectContact: (contact: User) => void
}

export default function ContactsList({ contacts, selectedContact, onSelectContact }: Props) {
  return (
    <div className="contacts-list">
      {contacts.length === 0 ? (
        <div className="no-contacts">
          <p>No contacts yet</p>
        </div>
      ) : (
        contacts.map((contact) => (
          <div
            key={contact._id}
            className={`contact-item ${selectedContact?._id === contact._id ? "active" : ""}`}
            onClick={() => onSelectContact(contact)}
          >
            <img src={contact.avatar || "/placeholder.svg"} alt={contact.username} className="avatar-sm" />
            <div className="contact-info">
              <p className="contact-name">@{contact.username}</p>
              <p className="contact-status">Online</p>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
