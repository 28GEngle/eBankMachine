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
    DEBUG[DEBUG PAGE]

    LOGIN --> HOME
    HOME --> TRANSACTION  & CHECK & DEBUG
    TRANSACTION --> WITHDRAW & DEPOSIT & TRANSFER
    CHECK --> PRINT & SCAN & MANCHK

    LOGIN ~~~|"45 seconds of inactivity logs user out"| LOGIN
    DEBUG ~~~|"C ROUTE\nShown if logged in user has access to debug features."| DEBUG
    TRANSACTION ~~~|"A ROUTE"| TRANSACTION
    CHECK ~~~|"B ROUTE"| CHECK
```

### Page And Functionality Information
---
**Login**
  - Logs in with Formbar ID and Pin
  - Auto logs out after 45 seconds of inactivity

**Home Page**
  - Display Name
  - User digipog balance
  - FormBank debt if applicable

**Transactions Page**
  - Choose between:
  1. Withdraw
  2. Deposit
  3. Transfer

**Check Page**
  - Choose between:
  1. Print Check
  2. Cash Check
  3. Manage Checks

**Debug Page**
  - Print x pogs
  - Get pog inventory
  - Direct motor control
  - Test print a check
  - Check Cancellation
  - Various Statistics
    - Raspberry Pi IP

**Withdrawing**
  - Input desired pogs
  - Shows preview of post-tax outcome

**Depositing**
  - Inputting a physical pog on any page, **while logged in,** routes to this page, and sets it up automatically. 
  - Shows preview of post-tax outcome

**Transfering**
  - Input digipogs to transfer and recipients ID
  - Shows preview containing what the recipient gets after tax

**Printing Checks**
  - Input recipient's ID (optional, blank recipient defaults to first-come-first-serve)
  - Input digipogs to transfer

**Cashing Checks**
  - Prompts user to scan check QR code
  - Displays confirmation page before cashing
    - Informs user if the check has been cancelled; date and time

**Managing Checks**
  - Shows uncashed checks
  - Option to cancel uncashed checks

---
## Route Information

**Login Page**
A user logs into FormBank using their ID and Pin provided via Formbar Oauth. They are redirected to the home page.

**Home Page**
If the user does not have debug access, they will be provided access to the Transactions Page and the Checks Page. If they have debug access, they will have access to the Debug Page.

**Transactions Page**
The user will be able to directly transfer digipogs to another recipient, withdraw and deposit pogs, and convert pogs to digipogs.

**Checks Page**
The user will be able to print checks, directed towards a specific user or first-come-first-serve if noone is provided. They will be able to specify the:
- Digipogs to transfer before tax
- Recipient ID (optional)
They will then be able to select a Create Check button which will print the check.

**Debug Page**
Only accessable to Logged in users marked with a debug access indicator, allowing the user to:
- Print X pogs
- Get pog inventory; High, med, low, empty
- Direct motor control; hold button to spin
- Test print a check with randomized values.
- Ability to cancel any check with either a full or no refund.
- Various statistics including the IP address of the Raspberry Pi.

---
## Backend Pseudo Code

**Checks**
The sender prints a check. The sent amount gets deducted out of the senders account, and transferred to the IRLTech Formbar Pool. When the check is scanned, the QR code will read the pointer to the specific transaction in the transactions database to send the correct amount of digipogs to the recipient.

The sender will have the option to cancel their check. User-Made check cancellations will return 70% of the orginal value. Debug accessors will be able to cancel checks for either a full refund, or no refund.

**Thermal Printer - Printing Checks**
The sender inputs the digipogs to send and an optional recipient, and presses the Create Check option. A check prints with the following:
- QR Code containing a pointer to the database entry of the transaction
- Senders ID and display name
- Recipients ID or "Ambiguous"
- Date created
- FormBank Logo (to be created)

**Transfers**
The sender initiates a direct transfer to a recipient ID. The sender sends the original amount plus a flat fee of 25 digipogs for the service fee. The digipogs go through FormBank as the middleman to transfer after fees.
