
Each page folder has an index.html. Serve directory indexes to enable clean
URLs such as /events/ and /local-love/. Keep the folder structure intact.
Edit the location cards in the Locations section of the root index.html.
Menu items and prices: menu-data.js.
Edit partner cards and their links in local-love/index.html.
Add, edit, or remove events in event-data.js. Both pages use that file.
The Events page lists every entry by date and start time. The homepage shows the first three.
Use a unique, stable id such as story-time-dec-17, a date in YYYY-MM-DD format,
and start and end times in 24-hour Central time, such as "13:00" and "15:00".
For events without set times, use an hours label such as "During shop hours".
Remove past events from the list when you update the schedule.
Each event has editable image and link fields.

Image examples:
  "image": { "src": "assets/event.jpg", "alt": "Flowers on the workshop table" }
  "image": { "src": "https://example.com/event-photo.jpg", "alt": "" }
Use the direct image URL for hosted photos. For local photos, put the file in
the assets folder. Leave src blank to display the card without an image.

Link examples:
  "link": { "type": "details", "url": "https://example.com/event-details" }
  "link": { "type": "tickets", "url": "https://example.com/event-tickets" }
The button says More info or Buy tickets depending on type. Leave url blank
when there is no external page. The homepage then links to the event card
on the Events page, where the card displays without a button.
Confirm event dates, registration details, hours, FAQ and external ordering links before publishing.
Design direction informed by Lounge (StyleShout / MIT).
No live changes made.
