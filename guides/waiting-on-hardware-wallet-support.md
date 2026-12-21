---
title: Waiting on hardware wallet support? What to do now | KeyCompass
description: Stuck in a hardware wallet support queue? How to check your funds are safe, fix common problems yourself, avoid fake support and get independent help.
category: Troubleshooting
published: 2026-12-21
checked: 2026-12-21
featured: no
---
# Waiting on hardware wallet support? What you can safely do now

> Support queues get long when the market is busy. Here is how to check your crypto is safe,
> fix the most common problems yourself, and avoid the scammers who target people who are waiting.

:::answer
Your crypto is held on the blockchain, not on your hardware wallet, so a device or app problem
almost never means your funds are gone. While you wait: never share your recovery phrase with
anyone, ignore anyone who contacts you offering help, check your balance on a block explorer,
and work through the safe checks below. Most problems turn out to be a connection, app or
network issue that you can fix in a few minutes.
:::

- Waiting is normal when the market is busy
- First, check your funds are where they should be
- The biggest risk while you wait: fake support
- Safe checks you can do yourself
- Make your support ticket easier to answer
- What not to do while you wait
- Getting independent help

## Waiting is normal when the market is busy

When prices move sharply, thousands of new people buy a hardware wallet at once, and support
teams at every wallet maker are flooded. A reply that usually takes a day can take much longer.
That is frustrating, especially when it is your money, but a slow reply is not a sign that
anything is wrong with your funds.

## First, check your funds are where they should be

Your device holds the keys that let you move your crypto. The crypto itself is recorded on the
blockchain, which anyone can look at. That means you can check your balance without your device or
anyone's help.

How you check depends on the network.

**Ethereum, Solana and similar networks** keep each account on one address, so a single
look-up shows everything:

1. **Find the account's address** in your wallet app under Receive.
2. **Paste it into a block explorer** for that network, for example etherscan.io for Ethereum
   or solscan.io for Solana.
3. **Check the balance and recent transactions** match what you expect.

**Bitcoin works differently.** Your wallet uses a fresh address for each payment, and sends
change to new addresses too, so one address only shows part of your balance. To see the whole
account, use its extended public key (an xpub, sometimes shown as a ypub or zpub):

1. **Find the account's xpub** in your wallet app's account details, often under Advanced.
2. **Paste it into a tool that can read it,** such as a watch-only wallet like Sparrow, or a
   block explorer that supports xpub look-ups.
3. **Check the total and recent transactions** match what you expect.

If the explorer or watch-only wallet shows your balance, your funds are safe, and the problem is
with how your app or device is displaying them.

:::warn Public keys, not secret ones
An address or xpub can't be used to move your funds, so it is safe to look up. An xpub does show
every address and transaction in that account, so only paste it into tools you trust. Neither
is your recovery phrase: no genuine site ever asks for your recovery phrase to "check" or "sync"
your wallet.
:::

## The biggest risk while you wait: fake support

Fake support is the most common way people lose crypto from a hardware wallet. Scammers watch
social media for people complaining about slow replies, then message them pretending to be the
wallet maker or a "recovery specialist".

- **Real support never messages you first.** Not on X, Telegram, Discord, WhatsApp or by phone.
- **Real support never asks for your recovery phrase.** Not in a form, a chat, a call or a
  "verification" step. Anyone who asks is stealing.
- **Only use the maker's official support site,** typed in yourself: support.ledger.com for
  Ledger, trezor.io/support for Trezor.
- **Ignore replies to your public posts** offering help, however official they look.
- **Never download a "fix" or "sync tool"** sent to you in a message.

If someone has already contacted you, read our guide to
[crypto scams in the UK](https://keycompass.co.uk/guides/crypto-scams-uk) before you reply.

## Safe checks you can do yourself

None of these steps puts your funds at risk. Work through the ones that match your problem.

### The device won't connect

- Try a **different USB cable**, ideally the one that came in the box. Some cables only charge.
- Try a **different USB port**, plugged straight into the computer rather than a hub.
- **Close other wallet apps** and browser wallet extensions, which can grab the connection.
- **Restart the computer** and the device.
- **Update the wallet app** from the maker's official website, not from a link.
- Try **another computer** or, if your device supports it, your phone.

### My balance is wrong or an account is missing

- **Check your balance on a block explorer** first, using the xpub for a Bitcoin account (see above).
- **Resync the wallet app.** Most apps have a refresh, resync or clear cache option in Settings.
  It does not touch your funds; it just rebuilds what the app shows.
- **Check the network.** A token sent on one network will not show on another. USDC on
  Ethereum and USDC on Solana are separate.
- **Add the account again.** Adding an account in the wallet app only reads the blockchain, and
  your existing funds will reappear if they are there.
- **Show hidden tokens.** Some apps hide small or unknown tokens by default.

### A transaction is stuck or hasn't arrived

- **Look up the transaction** on a block explorer using the transaction ID (also called a hash),
  shown in your wallet app's history.
- **Pending usually means the fee was low** at a busy time. It will often confirm by itself.
  Some wallets let you speed it up with a higher fee.
- **Arrived on the wrong network?** If you sent to an exchange, contact the exchange, not the
  wallet maker. Funds sent to the wrong network can sometimes be recovered by the receiving service.
- **Don't send the same payment again** until you know what happened to the first one.

### I've forgotten my PIN

- **Stop guessing.** A Ledger resets itself after three wrong PINs. A Trezor adds a longer delay
  after each wrong attempt and wipes itself after 16.
- **A reset doesn't lose your crypto** if you have your recovery phrase. You can restore it on
  the same device, entering the words on the device itself.
- **Not sure your phrase is complete?** Don't let the device reset until you have checked. Read
  [I've lost my recovery phrase. What now?](https://keycompass.co.uk/lost-recovery-phrase)

### My device is lost, broken or stolen

- **Your funds are still on the blockchain.** With your recovery phrase, you can restore them on
  a new device.
- **Buy a replacement directly from the maker** or an authorised reseller, never second-hand.
- **If it was stolen,** or you think anyone could have seen your recovery phrase, set up a new
  wallet with a new phrase and move your funds to it as soon as you can.

### A firmware update failed

- **Don't keep unplugging and retrying.** Follow the maker's official instructions for a failed
  update on their support site.
- **If the device resets,** your recovery phrase restores everything. Check you have it before
  you start.

## Make your support ticket easier to answer

A clear ticket gets a faster, more useful reply when support does reach you.

- **Reply to your existing ticket** rather than opening new ones, so your history stays together.
- Include your **device model**, **firmware version**, **wallet app version** and **computer or
  phone**.
- Say **exactly what happens**, with any error message word for word.
- Add the **transaction ID** or an explorer link if a payment is involved.
- List **what you've already tried** from this page.
- Attach **screenshots of the app**, but never of your recovery phrase.

## What not to do while you wait

:::warn Never, whoever asks
- Type your recovery phrase into a computer, phone, website or form.
- Share your screen with anyone who contacted you first.
- Install software, browser extensions or "fixes" from a link someone sent you.
- Pay anyone who promises to speed up your support ticket.
- Reset your device before you know your recovery phrase is correct and complete.
:::

## Getting independent help

If you don't want to wait, a KeyCompass drop-in hour is an hour on a video call with an
independent self-custody specialist. We work out what's going on, check things safely on your
own device while you stay in control, and agree the next steps. KeyCompass isn't affiliated with
Ledger, Trezor or any wallet maker, and can't access your support ticket, but most problems can
be understood and often fixed without waiting for one.

KeyCompass never asks for your recovery phrase, a photo of it or any part of it, and never contacts
you first about your crypto. Anyone who does, whatever they claim to be, is attempting to steal from you.

[Book a drop-in hour](https://cal.com/simongeils/drop-in-hour)
