import { contactDetails } from "@/content";
import { Icon } from "./Icon";

export function ContactDetails() {
  return (
    <address className="cn-contact-details">
      <span>
        <Icon name="pin" />
        <span>{contactDetails.address.join(", ")}</span>
      </span>
      <a href={`mailto:${contactDetails.email}`}>
        <Icon name="mail" />
        {contactDetails.email}
      </a>
      {contactDetails.phones.map((phone) => (
        <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>
          <Icon name="phone" />
          {phone}
        </a>
      ))}
    </address>
  );
}
