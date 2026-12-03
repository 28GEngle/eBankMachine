# Design Document
## Physical Connections
---
```mermaid
graph LR

HDMI[HDMI MONITOR]
USB[USB CAPTURE]
NFC[NFC MODULE]
PRINTER[PRINTER MODULE]
QR[QR SCANNER MODULE]
BEAM[BEAM BREAK MODULE]
MOTOR[MOTOR MODULE]
KEY[KEYPAD]
SITE[WEBSITE]

subgraph ARD[ARDUINO]
    MOTOR & BEAM
end

subgraph PI[RASPBERRY PI]
    KEY & QR & NFC --> USB
    HDMI & PRINTER
    SITE --> HDMI
end

ARD --> PI
```

## Web Interface
---
```mermaid
graph TD
    HOME[HOME PAGE]
    TRANSACTION[TRANSACTIONS PAGE]
    CHECK[CHECK PAGE]
    MANCHK[MANAGE CHECK]
    PRINT[PRINT CHECK]
    SCAN[CASH CHECK]

    LOGIN --> HOME
    HOME --> TRANSACTION  & CHECK
    TRANSACTION --> WITHDRAW & DEPOSIT & TRANSFER

    CHECK --> PRINT & SCAN & MANCHK
    LOGIN ~~~|"45 seconds of inactivity logs user out"| LOGIN
    TRANSACTION ~~~|"A ROUTE"| TRANSACTION
    CHECK ~~~|"B ROUTE"| CHECK
```

### Page Information
---
- **Login**
  - Logs in with Formbar ID and Pin
  - Auto logs out after 45 seconds of inactivity
- **Home Page**
  - Display Name
  - User digipog balance
  - FormBank debt if applicable
- **Transactions Page**
  - Choose between:
  1. Withdraw
  2. Deposit
  3. Transfer

- **Check Page**
  - Choose between:
  1. Print Check
  2. Cash Check
  3. Manage Checks
- **Withdrawing**
  - Input desired pogs
  - Shows preview of post-tax outcome

- **Depositing**
  - Inputting a physical pog on any page, **while logged in,** routes to this page and sets it up automatically.
  - Shows preview of post-tax outcome
- **Transfering**
  - Input digipogs to transfer and recipients ID
  - Shows preview containing what the recipient gets after tax
- **Printing Checks**
  - Input recipient's ID (optional, blank recipient defaults to first-come-first-serve)
  - Input digipogs to transfer
- **Cashing Checks**
  - Prompts user to scan check QR code
  - Displays confirmation page before cashing
    - Informs user if the check has been cancelled; date and time
- **Managing Checks**
  - Shows uncashed checks
  - Option to cancel uncashed checks