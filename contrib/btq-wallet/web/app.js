// Bitcoin Qnics web wallet: languages. Russian is the source text; English is
// looked up by the Russian string. Language: saved choice, else the browser's.
'use strict';
(function () {
  const EN = {
    'подключение к узлу…': 'connecting to the node…',
    'Новый кошелёк': 'New wallet',
    'Кошелёк хранит ключ только на этом устройстве. Узел никогда не видит ключ: подпись делается здесь, квантово-устойчивой подписью ML-DSA-44.': 'The wallet keeps the key only on this device. The node never sees it: signing happens here, with the quantum-resistant ML-DSA-44 signature.',
    'Создать кошелёк': 'Create wallet',
    'Или восстановить: 24 слова (в том числе из оригами-кошелька) или ключ из 64 символов': 'Or restore: 24 words (also from an origami paper wallet) or a 64-character key',
    'Восстановить': 'Restore',
    'Кошелёк закрыт': 'Wallet locked',
    'Ключ на этом устройстве зашифрован. Введите пароль кошелька.': 'The key on this device is encrypted. Enter the wallet password.',
    'Пароль': 'Password',
    'Открыть': 'Unlock',
    'Забыли пароль? Монеты не пропали: удалите кошелёк с устройства и восстановите его по 24 словам, затем задайте новый пароль.': 'Forgot the password? The coins are not lost: delete the wallet from this device, restore it from the 24 words and set a new password.',
    'Удалить кошелёк с этого устройства': 'Delete the wallet from this device',
    'Пароль кошелька': 'Wallet password',
    'Задайте пароль. Ключ будет храниться на устройстве только в зашифрованном виде, и без пароля кошелёк не откроется.': 'Set a password. The key is stored on this device only encrypted, and the wallet does not open without the password.',
    'Новый пароль (не меньше 8 символов)': 'New password (at least 8 characters)',
    'Повторите пароль': 'Repeat the password',
    'Сохранить пароль': 'Save password',
    'Отмена': 'Cancel',
    'Пароль не заменяет 24 слова: если забудете пароль, кошелёк восстанавливается только по словам.': 'The password does not replace the 24 words: if you forget it, the wallet can only be restored from the words.',
    'Ключ восстановления': 'Recovery key',
    'Перепишите эти 24 слова на бумагу и храните в надёжном месте. Кто знает ключ, тот распоряжается монетами. Потеряли телефон без ключа, значит, потеряли монеты.': 'Write these 24 words on paper and keep them safe. Whoever knows the key controls the coins. Lose the phone without the words and the coins are lost.',
    'Я записал ключ': 'I wrote the words down',
    'Баланс': 'Balance',
    'Созревают (намайненные, 100 блоков)': 'Maturing (mined, 100 blocks)',
    'Входящие, без подтверждения': 'Incoming, unconfirmed',
    'Отправляются': 'Being sent',
    'Высота блока': 'Block height',
    'Обновить': 'Refresh',
    'Мой адрес (получение и майнинг)': 'My address (receiving and mining)',
    'Скопировать адрес': 'Copy address',
    'Напечатать оригами-кошелёк': 'Print an origami paper wallet',
    'Введите пароль кошелька, чтобы напечатать оригами-кошелёк. На листе будут 24 слова: кто их увидит, тот распоряжается монетами.': 'Enter the wallet password to print an origami paper wallet. The sheet carries the 24 words: whoever sees them controls the coins.',
    'Браузер не открыл новую вкладку: разрешите всплывающие окна для этой страницы': 'The browser did not open a new tab: allow pop-ups for this page',
    'Перевод': 'Send',
    'Адрес получателя': 'Recipient address',
    'Сумма, BQN': 'Amount, BQN',
    'Всё': 'All',
    'Далее': 'Next',
    'Подписать и отправить': 'Sign and send',
    'Поступления': 'Received',
    'Настройки': 'Settings',
    'Закрыть кошелёк': 'Lock wallet',
    'Сменить пароль': 'Change password',
    'Показать ключ восстановления': 'Show recovery key',
    ' (майнинг)': ' (mining)',
    ' BQN\nКомиссия: ': ' BQN\nFee: ',
    ' · блок ': ' · block ',
    ' подтв.': ' conf.',
    '\n\nИли ключом: ': '\n\nOr as a key: ',
    '\nСумма: ': '\nAmount: ',
    'В словах ошибка: не сходится контрольная сумма': 'The words contain an error: the checksum does not match',
    'Введите 24 слова или ключ из 64 символов 0-9, a-f': 'Enter 24 words or a key of 64 characters 0-9, a-f',
    'Введите новый пароль. Старый перестанет подходить.': 'Enter the new password. The old one will stop working.',
    'Введите пароль кошелька, чтобы показать ключ восстановления. Убедитесь, что экран никто не видит.': 'Enter the wallet password to show the recovery key. Make sure nobody can see the screen.',
    'Введите текущий пароль кошелька': 'Enter the current wallet password',
    'Выделено, скопируйте вручную': 'Selected, copy it manually',
    'Задайте пароль для этого устройства. Ключ будет храниться только в зашифрованном виде.': 'Set a password for this device. The key is stored only encrypted.',
    'Защитите кошелёк паролем': 'Protect the wallet with a password',
    'Ключ этого кошелька хранится на устройстве без пароля. Задайте пароль: ключ будет зашифрован, и без пароля кошелёк больше не откроется.': 'This wallet\'s key is stored on the device without a password. Set one: the key will be encrypted, and the wallet will not open without it.',
    'Напишите УДАЛИТЬ для подтверждения': 'Type DELETE to confirm',
    'Не удалось вычислить ключ': 'Could not derive the key',
    'Не удалось подключиться к узлу: ': 'Could not connect to the node: ',
    'Не удалось сохранить зашифрованный ключ': 'Could not save the encrypted key',
    'Неверный пароль': 'Wrong password',
    'Неизвестное слово: ': 'Unknown word: ',
    'Отправлено. Номер перевода:\n': 'Sent. Transaction id:\n',
    'Ошибка ': 'Error ',
    'Пароли не совпадают': 'The passwords do not match',
    'Пароль изменён': 'Password changed',
    'Пароль слишком короткий: нужно не меньше 8 символов': 'The password is too short: at least 8 characters',
    'Подпись не прошла проверку': 'The signature failed its check',
    'Подпись не удалась': 'Signing failed',
    'Пока пусто': 'Nothing yet',
    'Получатель: ': 'Recipient: ',
    'Проверяю пароль…': 'Checking the password…',
    'Скопировано': 'Copied',
    'УДАЛИТЬ': 'DELETE',
    'Удалить кошелёк с этого устройства? Без записанных 24 слов монеты будут потеряны.': 'Delete the wallet from this device? Without the 24 words written down the coins are lost.',
    'Узел ответил не JSON (': 'The node did not answer with JSON (',
    'Укажите адрес и сумму': 'Enter an address and an amount',
    'Шифрую ключ…': 'Encrypting the key…',
    'всё': 'all',
    'ждёт блока': 'waiting for a block',
    'нет связи с узлом': 'no connection to the node',
    'основная сеть': 'mainnet',
    'сеть ': 'network ',
    'Кошелёк закрыт ': 'Wallet locked ',
    'Перенести BQN со старого адреса Bitcoin': 'Move BQN from an old Bitcoin address',
    'У каждого, у кого были биткоины на блоке 979 499, столько же BQN на тех же адресах. Введите ключ этого адреса (WIF: 5…, K…, L…) или сид-фразу Bitcoin-кошелька (12 или 24 слова). Кошелёк найдёт BQN и перенесёт их на ваш квантовый адрес. Ключ не покидает это устройство, биткоины в сети Bitcoin не двигаются.': 'Everyone who held bitcoin at block 979 499 has the same amount of BQN on the same addresses. Enter the key of that address (WIF: 5…, K…, L…) or the seed phrase of the Bitcoin wallet (12 or 24 words). The wallet finds the BQN and moves them to your quantum address. The key never leaves this device; your bitcoin on the Bitcoin network does not move.',
    'Ключ WIF или сид-фраза Bitcoin': 'WIF key or Bitcoin seed phrase',
    'Дополнительная фраза к сид-фразе (если была, обычно пусто)': 'Seed phrase passphrase (if you used one, usually empty)',
    'Найти монеты': 'Find coins',
    'Перенести на мой квантовый адрес': 'Move to my quantum address',
    'Вычисляю ключи…': 'Deriving keys…',
    'Ищу монеты по всем адресам, это занимает около 2 минут…': 'Searching all coins of these addresses, this takes about 2 minutes…',
    'На этих адресах BQN не найдено.': 'No BQN found on these addresses.',
    'Найдено: ': 'Found: ',
    ' BQN на ': ' BQN on ',
    ' адресах': ' addresses',
    'Ещё не созрело (награды майнинга): ': 'Not mature yet (mining rewards): ',
    'Перенос: ': 'Move: ',
    ' BQN, комиссия ': ' BQN, fee ',
    'Перенесено. Номер перевода:\n': 'Moved. Transaction id:\n',
    'Не похоже ни на ключ WIF, ни на сид-фразу из 12–24 слов': 'This is neither a WIF key nor a 12–24 word seed phrase',
    'Ключ WIF повреждён: не сходится контрольная сумма': 'The WIF key is damaged: the checksum does not match',
    'Это ключ другой сети': 'This key is for another network',
    'Узел назвал чужой адрес. Кошелёк остановлен.': 'The node named a different address. The wallet stopped.',
    'Неверная сумма': 'Invalid amount',
    'Неверный адрес получателя или адрес другой сети': 'Invalid recipient address or an address of another network',
    'Перевод не прошёл проверку кошелька, подпись отменена: ': 'The transaction failed the wallet check, signing cancelled: ',
    '\nСдача на ваш адрес: ': '\nChange to your address: ',
    '\n✓ Проверено кошельком': '\n✓ Checked by the wallet',
    'узел не описал тратимые монеты': 'the node did not describe the coins being spent',
    'перевод тратит монету, которая вам не принадлежит': 'the transaction spends a coin that is not yours',
    'неверный адрес получателя': 'invalid recipient address',
    'пустой выход': 'empty output',
    'перевод платит на адрес, которого вы не вводили': 'the transaction pays an address you did not enter',
    'введённый вами получатель не получает денег': 'the recipient you entered is not paid',
    'комиссия отрицательная или больше 0.01 BQN': 'the fee is negative or above 0.01 BQN',
    'сумма отличается от введённой': 'the amount differs from what you entered',
    'перевод заблокирован по времени': 'the transaction is time-locked',
    'узел просит подписать не этот перевод': 'the node asked to sign something other than this transaction',
    'В сид-фразе ошибка: не сходится контрольная сумма': 'The seed phrase contains an error: the checksum does not match',
  };
  const saved = localStorage.getItem('btq-lang');
  const lang = saved || ((navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en');
  window.BTQ_LANG = lang;
  window.L = (ru) => (lang === 'en' && Object.prototype.hasOwnProperty.call(EN, ru)) ? EN[ru] : ru;
  function translateDom() {
    document.documentElement.lang = lang;
    if (lang !== 'en') return;
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    for (const n of nodes) {
      const t = n.nodeValue.trim();
      if (t && Object.prototype.hasOwnProperty.call(EN, t)) n.nodeValue = n.nodeValue.replace(t, EN[t]);
    }
  }
  function langSwitch() {
    const el = document.getElementById('lang');
    if (!el) return;
    el.textContent = lang === 'en' ? 'Русский' : 'English';
    el.onclick = (e) => { e.preventDefault(); localStorage.setItem('btq-lang', lang === 'en' ? 'ru' : 'en'); location.reload(); };
  }
  document.addEventListener('DOMContentLoaded', () => { translateDom(); langSwitch(); });
})();

// ---- BEGIN tx-verify (checked like a hardware wallet; also run by test-verify.mjs) ----
// The node prepares the transaction, but the wallet trusts nothing it says: it
// parses the transaction itself, checks that every input is its own coin, that
// the recipient and amount are exactly what was typed and that any other output
// is change to its own address, works out the fee, and computes the signature
// hashes itself. The hashes commit to all spent amounts, so a node that lies
// about them only gets an invalid signature.
globalThis.BTQVerify = (function () {
  'use strict';
  const unhex = (s) => { if (!/^([0-9a-f]{2})*$/i.test(s)) throw new Error('not hex'); const a = new Uint8Array(s.length / 2); for (let i = 0; i < a.length; i++) a[i] = parseInt(s.substr(i * 2, 2), 16); return a; };
  const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
  const sha256 = async (b) => new Uint8Array(await crypto.subtle.digest('SHA-256', b));
  const u32 = (n) => { const b = new Uint8Array(4); new DataView(b.buffer).setUint32(0, n >>> 0, true); return b; };
  const i64 = (n) => { const b = new Uint8Array(8); new DataView(b.buffer).setBigInt64(0, BigInt(n), true); return b; };
  const varint = (n) => n < 0xfd ? Uint8Array.of(n) : n <= 0xffff ? Uint8Array.of(0xfd, n & 255, n >> 8) : cat(Uint8Array.of(0xfe), u32(n));

  // bech32 / bech32m (BIP173 / BIP350)
  const CS = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
  function polymod(v) {
    const G = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3]; let c = 1;
    for (const x of v) { const b = c >>> 25; c = ((c & 0x1ffffff) << 5) ^ x; for (let i = 0; i < 5; i++) if ((b >>> i) & 1) c ^= G[i]; }
    return c >>> 0;
  }
  const hrpExpand = (h) => [...[...h].map((c) => c.charCodeAt(0) >> 5), 0, ...[...h].map((c) => c.charCodeAt(0) & 31)];
  function convert(data, from, to, pad) {
    let acc = 0, bits = 0; const out = [], max = (1 << to) - 1;
    for (const v of data) { acc = (acc << from) | v; bits += from; while (bits >= to) { bits -= to; out.push((acc >> bits) & max); } }
    if (pad) { if (bits) out.push((acc << (to - bits)) & max); } else if (bits >= from || ((acc << (to - bits)) & max)) return null;
    return out;
  }
  function segwitDecode(hrp, addr) {
    const a = addr.toLowerCase();
    if (addr !== a && addr !== addr.toUpperCase()) return null;
    const p = a.lastIndexOf('1');
    if (p < 1 || a.slice(0, p) !== hrp || a.length > 90) return null;
    const d = [...a.slice(p + 1)].map((c) => CS.indexOf(c));
    if (d.length < 7 || d.some((x) => x < 0)) return null;
    const ver = d[0], chk = polymod([...hrpExpand(hrp), ...d]);
    if (chk !== (ver === 0 ? 1 : 0x2bc830a3)) return null;
    const prog = convert(d.slice(1, -6), 5, 8, false);
    if (!prog || prog.length < 2 || prog.length > 40 || ver > 16) return null;
    if (ver === 0 && prog.length !== 20 && prog.length !== 32) return null;
    return { ver, prog: Uint8Array.from(prog) };
  }
  // Bitcoin Qnics: quantum (witness v2, 32-byte) addresses have their own prefix, bqn1z…;
  // the older Bitcoin-style spelling bc1z… of the same address is still accepted.
  const QHRP = { bc: 'bqn', tb: 'tbqn', tq: 'tqn', bcrt: 'bqnrt' };
  const qhrpOf = (hrp) => QHRP[hrp] || hrp;
  function segwitEncode(hrp, ver, prog) {
    const d = [ver, ...convert(prog, 8, 5, true)];
    const p = polymod([...hrpExpand(hrp), ...d, 0, 0, 0, 0, 0, 0]) ^ (ver === 0 ? 1 : 0x2bc830a3);
    return hrp + '1' + [...d, ...[0, 1, 2, 3, 4, 5].map((i) => (p >>> (5 * (5 - i))) & 31)].map((x) => CS[x]).join('');
  }
  const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  async function b58check(s) {
    let n = 0n;
    for (const c of s) { const i = B58.indexOf(c); if (i < 0) return null; n = n * 58n + BigInt(i); }
    let h = n.toString(16); if (h.length % 2) h = '0' + h;
    const raw = cat(new Uint8Array(s.length - s.replace(/^1+/, '').length), h === '00' ? new Uint8Array(0) : unhex(h));
    if (raw.length !== 25) return null;
    const body = raw.slice(0, 21), chk = (await sha256(await sha256(body))).slice(0, 4);
    return chk.every((x, i) => x === raw[21 + i]) ? body : null;
  }
  // scriptPubKey of an address, computed here (not by the node)
  async function addressScript(addr, hrp) {
    let sw = segwitDecode(hrp, addr.trim());
    if (!sw) {
      const q = segwitDecode(qhrpOf(hrp), addr.trim());
      if (q && q.ver === 2 && q.prog.length === 32) sw = q;
    }
    if (sw) return hex(cat(Uint8Array.of(sw.ver ? 0x50 + sw.ver : 0, sw.prog.length), sw.prog));
    const b = await b58check(addr.trim());
    if (!b) return null;
    const main = hrp === 'bc';
    if (b[0] === (main ? 0x00 : 0x6f)) return '76a914' + hex(b.slice(1)) + '88ac';
    if (b[0] === (main ? 0x05 : 0xc4)) return 'a914' + hex(b.slice(1)) + '87';
    return null;
  }
  // own witness v2 output: OP_2 PUSH32 SHA256(ML-DSA-44 public key)
  async function ownScript(pubkeyHex) { return '5220' + hex(await sha256(unhex(pubkeyHex))); }
  async function ownAddress(pubkeyHex, hrp) { return segwitEncode(qhrpOf(hrp), 2, await sha256(unhex(pubkeyHex))); }

  function parseTx(h) {
    const b = unhex(h); let p = 0;
    const need = (n) => { if (p + n > b.length) throw new Error('short transaction'); };
    const take = (n) => { need(n); const r = b.slice(p, p + n); p += n; return r; };
    const rd32 = () => { need(4); const v = new DataView(b.buffer, p, 4).getUint32(0, true); p += 4; return v; };
    const rdvi = () => { const f = take(1)[0]; if (f < 0xfd) return f; if (f === 0xfd) { const r = take(2); return r[0] | (r[1] << 8); } if (f === 0xfe) return rd32(); throw new Error('bad size'); };
    const version = new DataView(take(4).buffer).getInt32(0, true);
    const nin = rdvi();
    if (nin === 0) throw new Error('no inputs (or witness data)');
    const vin = [];
    for (let i = 0; i < nin; i++) {
      const txid = take(32), vout = rd32(), ss = take(rdvi()), seq = rd32();
      if (ss.length) throw new Error('input has a scriptSig');
      vin.push({ prevout: cat(txid, u32(vout)), seq });
    }
    const nout = rdvi(), vout = [];
    for (let i = 0; i < nout; i++) {
      need(8); const value = new DataView(b.buffer, p, 8).getBigInt64(0, true); p += 8;
      vout.push({ value, script: hex(take(rdvi())) });
    }
    const locktime = rd32();
    if (p !== b.length) throw new Error('extra bytes after the transaction');
    return { version, vin, vout, locktime };
  }

  async function tagged(tag, msg) { const t = await sha256(new TextEncoder().encode(tag)); return sha256(cat(t, t, msg)); }
  // SignatureHashSchnorr(SIGHASH_DEFAULT | SIGHASH_FORKID, SigVersion::QUANTUM, forkid) of src/script/interpreter.cpp
  async function sighashes(tx, spent) {
    const sh = async (parts) => sha256(cat(...parts));
    const prevouts = await sh(tx.vin.map((x) => x.prevout));
    const amounts = await sh(spent.map((s) => i64(s.amount_sats)));
    const scripts = await sh(spent.map((s) => { const sc = unhex(s.script); return cat(varint(sc.length), sc); }));
    const seqs = await sh(tx.vin.map((x) => u32(x.seq)));
    const outs = await sh(tx.vout.map((o) => { const sc = unhex(o.script); return cat(i64(o.value), varint(sc.length), sc); }));
    const head = cat(Uint8Array.of(0x00, 0x40), u32(tx.version), u32(tx.locktime), prevouts, amounts, scripts, seqs, outs, Uint8Array.of(2 << 1));
    const res = [];
    for (let i = 0; i < tx.vin.length; i++) res.push(hex(await tagged('BTQ/TapSighash', cat(head, u32(i)))));
    return res;
  }

  const MAX_FEE = 1000000n;  // 0.01 BQN: a bigger fee is refused, whatever the node says
  // Returns { to, amount, fee, change, sighashes } checked here; throws on any mismatch.
  async function check(p, typed, pubkeyHex, hrp, tipHeight) {
    const tx = parseTx(p.tx);
    const own = await ownScript(pubkeyHex);
    if (!Array.isArray(p.spent) || p.spent.length !== tx.vin.length) throw new Error('узел не описал тратимые монеты');
    for (const s of p.spent) {
      if (s.script !== own) throw new Error('перевод тратит монету, которая вам не принадлежит');
      if (!Number.isSafeInteger(s.amount_sats) || s.amount_sats <= 0) throw new Error('узел не описал тратимые монеты');
    }
    const toScript = await addressScript(typed.to, hrp);
    if (!toScript) throw new Error('неверный адрес получателя');
    let paid = 0n, change = 0n, toCount = 0;
    for (const o of tx.vout) {
      if (o.value <= 0n) throw new Error('пустой выход');
      if (o.script === toScript && toCount === 0) { paid += o.value; toCount++; }
      else if (o.script === own) change += o.value;
      else throw new Error('перевод платит на адрес, которого вы не вводили');
    }
    if (toCount !== 1) throw new Error('введённый вами получатель не получает денег');
    const inSum = p.spent.reduce((n, s) => n + BigInt(s.amount_sats), 0n);
    const fee = inSum - paid - change;
    if (fee < 0n || fee > MAX_FEE) throw new Error('комиссия отрицательная или больше 0.01 BQN');
    if (typed.amountSats !== 'all' && paid !== BigInt(typed.amountSats)) throw new Error('сумма отличается от введённой');
    if (typed.amountSats === 'all' && change !== 0n) throw new Error('сумма отличается от введённой');
    if (tx.locktime >= 500000000 || (tipHeight !== undefined && tx.locktime > tipHeight + 1)) throw new Error('перевод заблокирован по времени');
    const hashes = await sighashes(tx, p.spent);
    if (!Array.isArray(p.sighashes) || p.sighashes.length !== hashes.length || p.sighashes.some((h, i) => h !== hashes[i])) throw new Error('узел просит подписать не этот перевод');
    return { to: typed.to.trim(), amount: paid, fee, change, sighashes: hashes };
  }
  // "1.5" -> 150000000n; null if not a valid amount
  function parseAmount(s) {
    const m = /^(\d{1,8})(?:\.(\d{1,8}))?$/.exec(s);
    if (!m) return null;
    const v = BigInt(m[1]) * 100000000n + BigInt((m[2] || '').padEnd(8, '0'));
    return v > 0n ? v : null;
  }
  const fmt = (sats) => { const s = sats.toString().padStart(9, '0'); return s.slice(0, -8) + '.' + s.slice(-8); };
  return { check, parseAmount, fmt, addressScript, ownAddress, ownScript, parseTx, sighashes };
})();
// ---- END tx-verify ----

// Bitcoin Qnics web wallet. The key lives only in this browser (localStorage,
// encrypted with the wallet password);
// the node sees the public key, the unsigned transaction and the signatures.
'use strict';
(function () {
  const $ = (id) => document.getElementById(id);
  const show = (id, on) => $(id).classList.toggle('hidden', !on);
  const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  const unhex = (s) => { const a = new Uint8Array(s.length / 2); for (let i = 0; i < a.length; i++) a[i] = parseInt(s.substr(i * 2, 2), 16); return a; };
  const msg = (id, text, cls) => { const el = $(id); el.textContent = text || ''; el.className = 'msg' + (cls ? ' ' + cls : ''); };

  let ml = null;      // WebAssembly exports
  let wasmBytes = null;
  let info = null;    // chain info from the node
  let pubkey = null;  // hex
  let address = null, shownAddress = null;
  let pending = null; // prepared transaction

  async function api(path, body) {
    const opts = body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
    const res = await fetch('api/' + path, opts);
    let data;
    try { data = await res.json(); } catch (e) { throw new Error(L('Узел ответил не JSON (') + res.status + ')'); }
    if (!res.ok) throw new Error(data.error || (L('Ошибка ') + res.status));
    return data;
  }

  async function loadWasm() {
    const res = await fetch('btq_mldsa.wasm');
    const bytes = await res.arrayBuffer();
    wasmBytes = new Uint8Array(bytes);
    const { instance } = await WebAssembly.instantiate(bytes, {});
    ml = instance.exports;
  }
  const mem = () => new Uint8Array(ml.memory.buffer);

  function deriveKey(seedHex) {
    mem().set(unhex(seedHex), ml.seed_ptr());
    if (ml.keypair() !== 0) throw new Error(L('Не удалось вычислить ключ'));
    return hex(mem().slice(ml.pk_ptr(), ml.pk_ptr() + 1312));
  }

  function signHash(seedHex, hashHex) {
    const m = mem();
    m.set(unhex(seedHex), ml.seed_ptr());
    m.set(crypto.getRandomValues(new Uint8Array(32)), ml.rnd_ptr());
    m.set(unhex(hashHex), ml.msg_ptr());
    if (ml.sign(32) !== 0) throw new Error(L('Подпись не удалась'));
    if (ml.verify(32) !== 0) throw new Error(L('Подпись не прошла проверку'));
    const sig = hex(mem().slice(ml.sig_ptr(), ml.sig_ptr() + 2420));
    mem().fill(0, ml.seed_ptr(), ml.seed_ptr() + 32);
    return sig;
  }

  // The key is stored only encrypted with the wallet password: PBKDF2-SHA256
  // (600 000 rounds, random salt) -> AES-256-GCM, both from the browser's Web Crypto.
  // Unlocked, it is held in memory only and dropped on lock or after 15 idle minutes.
  const storeKey = () => 'btq-seed-' + info.chain;    // old, unencrypted (v1 wallets)
  const vaultKey = () => 'btq-vault-' + info.chain;   // encrypted
  const PBKDF2_ROUNDS = 600000;
  const IDLE_LOCK_MS = 15 * 60 * 1000;
  let seed = null;     // hex, only while unlocked
  let afterPw = null;  // what to do once a password is set
  const getSeed = () => { if (!seed) throw new Error(L('Кошелёк закрыт')); return seed; };
  const b64 = (u) => btoa(String.fromCharCode(...u));
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function aesKey(password, salt, rounds) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function saveVault(seedHex, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await aesKey(password, salt, PBKDF2_ROUNDS);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, unhex(seedHex)));
    localStorage.setItem(vaultKey(), JSON.stringify({ v: 1, kdf: 'PBKDF2-SHA256', rounds: PBKDF2_ROUNDS, salt: b64(salt), iv: b64(iv), ct: b64(ct) }));
    const back = await openVault(password);  // read back before the plain copy goes
    if (back !== seedHex) throw new Error(L('Не удалось сохранить зашифрованный ключ'));
    localStorage.removeItem(storeKey());
  }
  async function openVault(password) {
    const v = JSON.parse(localStorage.getItem(vaultKey()));
    const key = await aesKey(password, unb64(v.salt), v.rounds);
    try {
      return hex(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(v.iv) }, key, unb64(v.ct))));
    } catch (e) { throw new Error(L('Неверный пароль')); }
  }
  function screen(id) {
    for (const x of ['welcome', 'backup', 'wallet', 'unlock', 'setpw']) show(x, x === id);
  }
  function askPassword(title, text, then, cancellable) {
    $('setpwTitle').textContent = title; $('setpwText').textContent = text;
    $('pw1').value = ''; $('pw2').value = ''; msg('setpwMsg', '');
    show('setpwCancel', !!cancellable);
    afterPw = then; screen('setpw'); $('pw1').focus();
  }
  function lockWallet() {
    legacyReset();
    seed = null; pubkey = null; address = null; pending = null;
    $('unlockPw').value = ''; msg('unlockMsg', ''); screen('unlock');
  }
  let lastActive = Date.now();
  for (const ev of ['pointerdown', 'keydown', 'touchstart']) addEventListener(ev, () => { lastActive = Date.now(); }, { passive: true });
  setInterval(() => { if (seed && Date.now() - lastActive > IDLE_LOCK_MS) lockWallet(); }, 20000);

  async function openWallet() {
    pubkey = deriveKey(getSeed());
    const a = await api('address', { pubkey });
    // the address is computed here too: a node that names another address is refused
    if (await BTQVerify.addressScript(a.address, info.hrp) !== await BTQVerify.ownScript(pubkey)) throw new Error(L('Узел назвал чужой адрес. Кошелёк остановлен.'));
    address = a.address;  // as the node writes it (older nodes: bc1z…), for the node's API
    shownAddress = await BTQVerify.ownAddress(pubkey, info.hrp);  // bqn1z…
    $('address').textContent = shownAddress;
    screen('wallet');
    await refresh();
  }

  async function refresh() {
    try {
      const b = await api('balance?address=' + encodeURIComponent(address));
      $('balance').textContent = b.spendable;
      $('immature').textContent = b.immature;
      $('incoming').textContent = b.incoming;
      $('outgoing').textContent = b.outgoing;
      $('height').textContent = b.height;
      $('net').textContent = (info.chain === 'main' ? L('основная сеть') : L('сеть ') + info.chain) + L(' · блок ') + b.height;
      const ul = $('received'); ul.textContent = '';
      if (!b.received.length) { const li = document.createElement('li'); li.textContent = L('Пока пусто'); ul.appendChild(li); }
      for (const r of b.received.slice(0, 10)) {
        const li = document.createElement('li');
        const left = document.createElement('span');
        left.textContent = '+' + r.amount + ' BQN' + (r.coinbase ? L(' (майнинг)') : '');
        const right = document.createElement('span');
        right.textContent = r.confirmations ? r.confirmations + L(' подтв.') : L('ждёт блока');
        li.append(left, right); ul.appendChild(li);
      }
    } catch (e) { $('balance').textContent = '?'; msg('sendMsg', e.message, 'bad'); }
  }

  function newSeed() { return hex(crypto.getRandomValues(new Uint8Array(32))); }

  // The 32-byte key can also be written as 24 words (BIP39 English list and
  // checksum). The words ARE the key; they are not run through BIP39's PBKDF2,
  // so they do not open Bitcoin wallets and Bitcoin seed phrases do not open this one.
  const WORDS = 'abandon ability able about above absent absorb abstract absurd abuse access accident account accuse achieve acid acoustic acquire across act action actor actress actual adapt add addict address adjust admit adult advance advice aerobic affair afford afraid again age agent agree ahead aim air airport aisle alarm album alcohol alert alien all alley allow almost alone alpha already also alter always amateur amazing among amount amused analyst anchor ancient anger angle angry animal ankle announce annual another answer antenna antique anxiety any apart apology appear apple approve april arch arctic area arena argue arm armed armor army around arrange arrest arrive arrow art artefact artist artwork ask aspect assault asset assist assume asthma athlete atom attack attend attitude attract auction audit august aunt author auto autumn average avocado avoid awake aware away awesome awful awkward axis baby bachelor bacon badge bag balance balcony ball bamboo banana banner bar barely bargain barrel base basic basket battle beach bean beauty because become beef before begin behave behind believe below belt bench benefit best betray better between beyond bicycle bid bike bind biology bird birth bitter black blade blame blanket blast bleak bless blind blood blossom blouse blue blur blush board boat body boil bomb bone bonus book boost border boring borrow boss bottom bounce box boy bracket brain brand brass brave bread breeze brick bridge brief bright bring brisk broccoli broken bronze broom brother brown brush bubble buddy budget buffalo build bulb bulk bullet bundle bunker burden burger burst bus business busy butter buyer buzz cabbage cabin cable cactus cage cake call calm camera camp can canal cancel candy cannon canoe canvas canyon capable capital captain car carbon card cargo carpet carry cart case cash casino castle casual cat catalog catch category cattle caught cause caution cave ceiling celery cement census century cereal certain chair chalk champion change chaos chapter charge chase chat cheap check cheese chef cherry chest chicken chief child chimney choice choose chronic chuckle chunk churn cigar cinnamon circle citizen city civil claim clap clarify claw clay clean clerk clever click client cliff climb clinic clip clock clog close cloth cloud clown club clump cluster clutch coach coast coconut code coffee coil coin collect color column combine come comfort comic common company concert conduct confirm congress connect consider control convince cook cool copper copy coral core corn correct cost cotton couch country couple course cousin cover coyote crack cradle craft cram crane crash crater crawl crazy cream credit creek crew cricket crime crisp critic crop cross crouch crowd crucial cruel cruise crumble crunch crush cry crystal cube culture cup cupboard curious current curtain curve cushion custom cute cycle dad damage damp dance danger daring dash daughter dawn day deal debate debris decade december decide decline decorate decrease deer defense define defy degree delay deliver demand demise denial dentist deny depart depend deposit depth deputy derive describe desert design desk despair destroy detail detect develop device devote diagram dial diamond diary dice diesel diet differ digital dignity dilemma dinner dinosaur direct dirt disagree discover disease dish dismiss disorder display distance divert divide divorce dizzy doctor document dog doll dolphin domain donate donkey donor door dose double dove draft dragon drama drastic draw dream dress drift drill drink drip drive drop drum dry duck dumb dune during dust dutch duty dwarf dynamic eager eagle early earn earth easily east easy echo ecology economy edge edit educate effort egg eight either elbow elder electric elegant element elephant elevator elite else embark embody embrace emerge emotion employ empower empty enable enact end endless endorse enemy energy enforce engage engine enhance enjoy enlist enough enrich enroll ensure enter entire entry envelope episode equal equip era erase erode erosion error erupt escape essay essence estate eternal ethics evidence evil evoke evolve exact example excess exchange excite exclude excuse execute exercise exhaust exhibit exile exist exit exotic expand expect expire explain expose express extend extra eye eyebrow fabric face faculty fade faint faith fall false fame family famous fan fancy fantasy farm fashion fat fatal father fatigue fault favorite feature february federal fee feed feel female fence festival fetch fever few fiber fiction field figure file film filter final find fine finger finish fire firm first fiscal fish fit fitness fix flag flame flash flat flavor flee flight flip float flock floor flower fluid flush fly foam focus fog foil fold follow food foot force forest forget fork fortune forum forward fossil foster found fox fragile frame frequent fresh friend fringe frog front frost frown frozen fruit fuel fun funny furnace fury future gadget gain galaxy gallery game gap garage garbage garden garlic garment gas gasp gate gather gauge gaze general genius genre gentle genuine gesture ghost giant gift giggle ginger giraffe girl give glad glance glare glass glide glimpse globe gloom glory glove glow glue goat goddess gold good goose gorilla gospel gossip govern gown grab grace grain grant grape grass gravity great green grid grief grit grocery group grow grunt guard guess guide guilt guitar gun gym habit hair half hammer hamster hand happy harbor hard harsh harvest hat have hawk hazard head health heart heavy hedgehog height hello helmet help hen hero hidden high hill hint hip hire history hobby hockey hold hole holiday hollow home honey hood hope horn horror horse hospital host hotel hour hover hub huge human humble humor hundred hungry hunt hurdle hurry hurt husband hybrid ice icon idea identify idle ignore ill illegal illness image imitate immense immune impact impose improve impulse inch include income increase index indicate indoor industry infant inflict inform inhale inherit initial inject injury inmate inner innocent input inquiry insane insect inside inspire install intact interest into invest invite involve iron island isolate issue item ivory jacket jaguar jar jazz jealous jeans jelly jewel job join joke journey joy judge juice jump jungle junior junk just kangaroo keen keep ketchup key kick kid kidney kind kingdom kiss kit kitchen kite kitten kiwi knee knife knock know lab label labor ladder lady lake lamp language laptop large later latin laugh laundry lava law lawn lawsuit layer lazy leader leaf learn leave lecture left leg legal legend leisure lemon lend length lens leopard lesson letter level liar liberty library license life lift light like limb limit link lion liquid list little live lizard load loan lobster local lock logic lonely long loop lottery loud lounge love loyal lucky luggage lumber lunar lunch luxury lyrics machine mad magic magnet maid mail main major make mammal man manage mandate mango mansion manual maple marble march margin marine market marriage mask mass master match material math matrix matter maximum maze meadow mean measure meat mechanic medal media melody melt member memory mention menu mercy merge merit merry mesh message metal method middle midnight milk million mimic mind minimum minor minute miracle mirror misery miss mistake mix mixed mixture mobile model modify mom moment monitor monkey monster month moon moral more morning mosquito mother motion motor mountain mouse move movie much muffin mule multiply muscle museum mushroom music must mutual myself mystery myth naive name napkin narrow nasty nation nature near neck need negative neglect neither nephew nerve nest net network neutral never news next nice night noble noise nominee noodle normal north nose notable note nothing notice novel now nuclear number nurse nut oak obey object oblige obscure observe obtain obvious occur ocean october odor off offer office often oil okay old olive olympic omit once one onion online only open opera opinion oppose option orange orbit orchard order ordinary organ orient original orphan ostrich other outdoor outer output outside oval oven over own owner oxygen oyster ozone pact paddle page pair palace palm panda panel panic panther paper parade parent park parrot party pass patch path patient patrol pattern pause pave payment peace peanut pear peasant pelican pen penalty pencil people pepper perfect permit person pet phone photo phrase physical piano picnic picture piece pig pigeon pill pilot pink pioneer pipe pistol pitch pizza place planet plastic plate play please pledge pluck plug plunge poem poet point polar pole police pond pony pool popular portion position possible post potato pottery poverty powder power practice praise predict prefer prepare present pretty prevent price pride primary print priority prison private prize problem process produce profit program project promote proof property prosper protect proud provide public pudding pull pulp pulse pumpkin punch pupil puppy purchase purity purpose purse push put puzzle pyramid quality quantum quarter question quick quit quiz quote rabbit raccoon race rack radar radio rail rain raise rally ramp ranch random range rapid rare rate rather raven raw razor ready real reason rebel rebuild recall receive recipe record recycle reduce reflect reform refuse region regret regular reject relax release relief rely remain remember remind remove render renew rent reopen repair repeat replace report require rescue resemble resist resource response result retire retreat return reunion reveal review reward rhythm rib ribbon rice rich ride ridge rifle right rigid ring riot ripple risk ritual rival river road roast robot robust rocket romance roof rookie room rose rotate rough round route royal rubber rude rug rule run runway rural sad saddle sadness safe sail salad salmon salon salt salute same sample sand satisfy satoshi sauce sausage save say scale scan scare scatter scene scheme school science scissors scorpion scout scrap screen script scrub sea search season seat second secret section security seed seek segment select sell seminar senior sense sentence series service session settle setup seven shadow shaft shallow share shed shell sheriff shield shift shine ship shiver shock shoe shoot shop short shoulder shove shrimp shrug shuffle shy sibling sick side siege sight sign silent silk silly silver similar simple since sing siren sister situate six size skate sketch ski skill skin skirt skull slab slam sleep slender slice slide slight slim slogan slot slow slush small smart smile smoke smooth snack snake snap sniff snow soap soccer social sock soda soft solar soldier solid solution solve someone song soon sorry sort soul sound soup source south space spare spatial spawn speak special speed spell spend sphere spice spider spike spin spirit split spoil sponsor spoon sport spot spray spread spring spy square squeeze squirrel stable stadium staff stage stairs stamp stand start state stay steak steel stem step stereo stick still sting stock stomach stone stool story stove strategy street strike strong struggle student stuff stumble style subject submit subway success such sudden suffer sugar suggest suit summer sun sunny sunset super supply supreme sure surface surge surprise surround survey suspect sustain swallow swamp swap swarm swear sweet swift swim swing switch sword symbol symptom syrup system table tackle tag tail talent talk tank tape target task taste tattoo taxi teach team tell ten tenant tennis tent term test text thank that theme then theory there they thing this thought three thrive throw thumb thunder ticket tide tiger tilt timber time tiny tip tired tissue title toast tobacco today toddler toe together toilet token tomato tomorrow tone tongue tonight tool tooth top topic topple torch tornado tortoise toss total tourist toward tower town toy track trade traffic tragic train transfer trap trash travel tray treat tree trend trial tribe trick trigger trim trip trophy trouble truck true truly trumpet trust truth try tube tuition tumble tuna tunnel turkey turn turtle twelve twenty twice twin twist two type typical ugly umbrella unable unaware uncle uncover under undo unfair unfold unhappy uniform unique unit universe unknown unlock until unusual unveil update upgrade uphold upon upper upset urban urge usage use used useful useless usual utility vacant vacuum vague valid valley valve van vanish vapor various vast vault vehicle velvet vendor venture venue verb verify version very vessel veteran viable vibrant vicious victory video view village vintage violin virtual virus visa visit visual vital vivid vocal voice void volcano volume vote voyage wage wagon wait walk wall walnut want warfare warm warrior wash wasp waste water wave way wealth weapon wear weasel weather web wedding weekend weird welcome west wet whale what wheat wheel when where whip whisper wide width wife wild will win window wine wing wink winner winter wire wisdom wise wish witness wolf woman wonder wood wool word work world worry worth wrap wreck wrestle wrist write wrong yard year yellow you young youth zebra zero zone zoo'.split(' ');
  async function seedWords(seedHex) {
    const seed = unhex(seedHex);
    const cs = new Uint8Array(await crypto.subtle.digest('SHA-256', seed))[0];
    let bits = ''; for (const b of seed) bits += b.toString(2).padStart(8, '0');
    bits += cs.toString(2).padStart(8, '0');
    const w = []; for (let i = 0; i < 24; i++) w.push(WORDS[parseInt(bits.slice(i * 11, i * 11 + 11), 2)]);
    return w;
  }
  async function parseSeed(text) {
    const t = text.trim().toLowerCase();
    const h = t.replace(/\s+/g, '');
    if (/^[0-9a-f]{64}$/.test(h)) return h;
    const words = t.split(/\s+/);
    if (words.length !== 24) throw new Error(L('Введите 24 слова или ключ из 64 символов 0-9, a-f'));
    let bits = '';
    for (const w of words) { const i = WORDS.indexOf(w); if (i < 0) throw new Error(L('Неизвестное слово: ') + w); bits += i.toString(2).padStart(11, '0'); }
    const seed = new Uint8Array(32); for (let i = 0; i < 32; i++) seed[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
    const cs = new Uint8Array(await crypto.subtle.digest('SHA-256', seed))[0];
    if (cs !== parseInt(bits.slice(256), 2)) throw new Error(L('В словах ошибка: не сходится контрольная сумма'));
    return hex(seed);
  }
  async function showBackup(seedHex) {
    const w = await seedWords(seedHex);
    $('seedText').textContent = w.map((x, i) => (i + 1) + '. ' + x).join('  ') + L('\n\nИли ключом: ') + seedHex;
  }

  async function start() {
    try {
      await loadWasm();
      info = await api('info');
      $('net').textContent = (info.chain === 'main' ? L('основная сеть') : L('сеть ') + info.chain) + L(' · блок ') + info.height;
      if (localStorage.getItem(vaultKey())) { screen('unlock'); $('unlockPw').focus(); }
      else if (localStorage.getItem(storeKey())) {
        seed = localStorage.getItem(storeKey());
        askPassword(L('Защитите кошелёк паролем'), L('Ключ этого кошелька хранится на устройстве без пароля. Задайте пароль: ключ будет зашифрован, и без пароля кошелёк больше не откроется.'), openWallet);
      } else screen('welcome');
    } catch (e) {
      $('net').textContent = L('нет связи с узлом');
      show('welcome', true);
      msg('welcomeMsg', L('Не удалось подключиться к узлу: ') + e.message, 'bad');
    }
  }

  let backupThen = null;
  $('create').onclick = () => {
    seed = newSeed();
    showBackup(seed).catch((e) => alert(e.message));
    backupThen = () => askPassword(L('Пароль кошелька'), L('Задайте пароль. Ключ будет храниться на устройстве только в зашифрованном виде, и без пароля кошелёк не откроется.'), openWallet);
    screen('backup');
  };
  $('backupDone').onclick = () => {
    $('seedText').textContent = '';
    if (backupThen) { const f = backupThen; backupThen = null; f(); } else screen('wallet');
  };
  $('restore').onclick = async () => {
    try { seed = await parseSeed($('restoreSeed').value); } catch (e) { msg('welcomeMsg', e.message, 'bad'); return; }
    $('restoreSeed').value = '';
    askPassword(L('Пароль кошелька'), L('Задайте пароль для этого устройства. Ключ будет храниться только в зашифрованном виде.'), openWallet);
  };
  $('setpwBtn').onclick = async () => {
    const a = $('pw1').value, b = $('pw2').value;
    if (a.length < 8) { msg('setpwMsg', L('Пароль слишком короткий: нужно не меньше 8 символов'), 'bad'); return; }
    if (a !== b) { msg('setpwMsg', L('Пароли не совпадают'), 'bad'); return; }
    $('setpwBtn').disabled = true; msg('setpwMsg', L('Шифрую ключ…'));
    try {
      await saveVault(getSeed(), a);
      $('pw1').value = ''; $('pw2').value = '';
      const f = afterPw; afterPw = null;
      if (f) await f(); else screen('wallet');
      if (f === null) msg('sendMsg', L('Пароль изменён'), 'ok');
    } catch (e) { msg('setpwMsg', e.message, 'bad'); }
    $('setpwBtn').disabled = false;
  };
  $('setpwCancel').onclick = () => { afterPw = null; screen('wallet'); };
  $('unlockBtn').onclick = async () => {
    $('unlockBtn').disabled = true; msg('unlockMsg', L('Проверяю пароль…'));
    try {
      seed = await openVault($('unlockPw').value);
      $('unlockPw').value = ''; msg('unlockMsg', '');
      await openWallet();
    } catch (e) { seed = null; msg('unlockMsg', e.message, 'bad'); }
    $('unlockBtn').disabled = false;
  };
  $('unlockPw').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('unlockBtn').click(); });
  $('lock').onclick = lockWallet;
  $('changePw').onclick = async () => {
    const pw = prompt(L('Введите текущий пароль кошелька'));
    if (pw === null) return;
    try { if (await openVault(pw) !== getSeed()) throw new Error(L('Неверный пароль')); }
    catch (e) { msg('sendMsg', e.message, 'bad'); return; }
    askPassword(L('Сменить пароль'), L('Введите новый пароль. Старый перестанет подходить.'), null, true);
  };
  $('refresh').onclick = refresh;
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(shownAddress); $('copy').textContent = L('Скопировано'); }
    catch (e) { const r = document.createRange(); r.selectNodeContents($('address')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('copy').textContent = L('Выделено, скопируйте вручную'); }
    setTimeout(() => { $('copy').textContent = L('Скопировать адрес'); }, 2500);
  };
  $('all').onclick = () => { $('amount').value = L('всё'); };

  $('prepare').onclick = async () => {
    msg('sendMsg', ''); pending = null; show('confirm', false);
    const to = $('to').value.trim();
    let amount = $('amount').value.trim().replace(',', '.');
    if (amount === L('всё')) amount = 'all';
    if (!to || !amount) { msg('sendMsg', L('Укажите адрес и сумму'), 'bad'); return; }
    const amountSats = amount === 'all' ? 'all' : BTQVerify.parseAmount(amount);
    if (amountSats === null) { msg('sendMsg', L('Неверная сумма'), 'bad'); return; }
    if (!await BTQVerify.addressScript(to, info.hrp)) { msg('sendMsg', L('Неверный адрес получателя или адрес другой сети'), 'bad'); return; }
    $('prepare').disabled = true;
    try {
      const p = await api('prepare', { from: address, to, amount });
      // checked here like a hardware wallet: what is shown and signed comes from
      // the transaction itself, never from the node's own description of it
      let c;
      try { c = await BTQVerify.check(p, { to, amountSats }, pubkey, info.hrp, Number($('height').textContent) || undefined); }
      catch (e) { throw new Error(L('Перевод не прошёл проверку кошелька, подпись отменена: ') + L(e.message)); }
      pending = { tx: p.tx, sighashes: c.sighashes };
      $('summary').textContent = L('Получатель: ') + c.to + L('\nСумма: ') + BTQVerify.fmt(c.amount) + L(' BQN\nКомиссия: ') + BTQVerify.fmt(c.fee) + ' BQN'
        + (c.change > 0n ? L('\nСдача на ваш адрес: ') + BTQVerify.fmt(c.change) + ' BQN' : '') + L('\n✓ Проверено кошельком');
      show('confirm', true);
    } catch (e) { msg('sendMsg', e.message, 'bad'); }
    $('prepare').disabled = false;
  };
  $('cancel').onclick = () => { pending = null; show('confirm', false); };
  $('sign').onclick = async () => {
    if (!pending) return;
    $('sign').disabled = true;
    try {
      const seed = getSeed();
      const signatures = pending.sighashes.map((h) => signHash(seed, h));
      const r = await api('send', { tx: pending.tx, signatures, pubkey });
      msg('sendMsg', L('Отправлено. Номер перевода:\n') + r.txid, 'ok');
      show('confirm', false); pending = null; $('amount').value = '';
      await refresh();
    } catch (e) { msg('sendMsg', e.message, 'bad'); }
    $('sign').disabled = false;
  };
  $('showSeed').onclick = async () => {
    const pw = prompt(L('Введите пароль кошелька, чтобы показать ключ восстановления. Убедитесь, что экран никто не видит.'));
    if (pw === null) return;
    try { if (await openVault(pw) !== getSeed()) throw new Error(L('Неверный пароль')); }
    catch (e) { msg('sendMsg', e.message, 'bad'); return; }
    showBackup(getSeed()).catch((e) => alert(e.message));
    backupThen = null; screen('backup'); window.scrollTo(0, 0);
  };
  // ---- Origami paper wallet of this wallet's own key ------------------------
  // The tab is empty (about:blank) and offline; its page code runs from this
  // script (the node's CSP forbids inline scripts). Nothing is stored or sent.
  $('printOrigami').onclick = async () => {
    const pw = prompt(L('Введите пароль кошелька, чтобы напечатать оригами-кошелёк. На листе будут 24 слова: кто их увидит, тот распоряжается монетами.'));
    if (pw === null) return;
    try { if (await openVault(pw) !== getSeed()) throw new Error(L('Неверный пароль')); }
    catch (e) { msg('sendMsg', e.message, 'bad'); return; }
    const tab = window.open('', '_blank');
    if (!tab) { msg('sendMsg', L('Браузер не открыл новую вкладку: разрешите всплывающие окна для этой страницы'), 'bad'); return; }
    let b64 = ''; for (let i = 0; i < wasmBytes.length; i += 0x8000) b64 += String.fromCharCode.apply(null, wasmBytes.subarray(i, i + 0x8000));
    tab.document.open(); tab.document.write(PAPER_HTML); tab.document.close();
    tab.BTQ_WASM_B64 = btoa(b64); tab.BTQ_WORDS = WORDS;
    tab.BTQ_PRESET = { key: getSeed(), hrp: info.hrp };
    paperMain(tab);
  };
  // PAPER-EMBED-BEGIN (generated by contrib/btq-wallet/paper/embed.sh)
  const PAPER_HTML = "<!DOCTYPE html>\n<html lang=\"ru\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Bitcoin Qnics · оригами-кошелёк</title>\n<style>\n  body { margin:0; font:15px/1.45 system-ui,\"Segoe UI\",Roboto,sans-serif; background:#0f172a; color:#e2e8f0; }\n  main { max-width:860px; margin:0 auto; padding:16px; }\n  h1 { font-size:20px; margin:8px 0 4px; } p { margin:6px 0; }\n  .card { background:#1e293b; border:1px solid #334155; border-radius:14px; padding:14px; margin:12px 0; }\n  .card h2 { font-size:14px; color:#94a3b8; margin:0 0 8px; }\n  #animals { display:flex; flex-wrap:wrap; gap:8px; }\n  .animal { background:#0b1222; border:2px solid #334155; border-radius:12px; color:#e2e8f0; padding:6px 8px; cursor:pointer; display:flex; flex-direction:column; align-items:center; width:92px; }\n  .animal.on { border-color:#f59e0b; }\n  button.main { padding:11px 16px; border:0; border-radius:10px; background:#f59e0b; color:#111; font-weight:700; font-size:15px; cursor:pointer; margin:6px 6px 0 0; }\n  button.ghost { background:transparent; color:#e2e8f0; border:1px solid #334155; }\n  button:disabled { opacity:.45; }\n  textarea, select { width:100%; box-sizing:border-box; padding:10px; border-radius:10px; border:1px solid #334155; background:#0b1222; color:#e2e8f0; font:14px ui-monospace,Consolas,monospace; }\n  select { width:auto; font-family:inherit; }\n  .warn { color:#f59e0b; } .addr { font:13px ui-monospace,Consolas,monospace; word-break:break-all; }\n  #pages svg.page { display:block; width:100%; height:auto; background:#fff; margin:12px 0; border-radius:6px; }\n  @media print {\n    @page { size: A4; margin: 0; }\n    body { background:#fff; } main { max-width:none; padding:0; }\n    .noprint { display:none !important; }\n    #pages svg.page { width:210mm; height:297mm; margin:0; border-radius:0; page-break-after:always; break-after:page; }\n  }\n  .site-foot { color:#888; font-size:12px; text-align:center; margin:24px 0; }\n  @media print { .site-foot { display:none; } }\n</style>\n</head>\n<body>\n<main>\n  <div class=\"noprint\">\n    <h1>Оригами-кошелёк Bitcoin Qnics</h1>\n    <p>Печатается лист A4: из квадрата складывается зверушка. 24 секретных слова оказываются внутри, QR-код адреса снаружи. Страница работает без интернета; ключ создаётся здесь и никуда не отправляется.</p>\n    <p id=\"status\">Загрузка…</p>\n    <div class=\"card\"><h2>1. Зверушка</h2><div id=\"animals\"></div></div>\n    <div class=\"card\"><h2>2. Ключ</h2>\n      <label>Сеть: <select id=\"net\"><option value=\"bc\">основная (bqn1z…)</option><option value=\"tq\">тестовая (tqn1z…)</option></select></label>\n      <div><button id=\"newKey\" class=\"main\">Новый кошелёк (подарок)</button></div>\n      <p style=\"margin-top:12px\">Или напечатать существующий кошелёк: вставьте 24 слова или ключ из 64 символов.</p>\n      <textarea id=\"keyText\" rows=\"2\" autocomplete=\"off\" spellcheck=\"false\"></textarea>\n      <button id=\"useKey\" class=\"main ghost\">Использовать этот ключ</button>\n      <p id=\"keyInfo\" class=\"warn\"></p>\n      <p>Адрес: <span id=\"addr\" class=\"addr\">—</span></p>\n    </div>\n    <div class=\"card\"><h2>3. Печать</h2>\n      <p>Печатайте на обычной бумаге 80–100 г/м², в масштабе 100 %. Принтер без памяти и «облака» надёжнее.</p>\n      <label>Листов: <select id=\"sheets\"><option value=\"2\">2: квадрат + крупная схема</option><option value=\"1\">1: квадрат и схема на одном листе</option></select></label>\n      <label>Печать: <select id=\"color\"><option value=\"color\">цветная</option><option value=\"bw\">чёрно-белая, только контуры (экономит картридж)</option></select></label>\n      <div><button id=\"print\" class=\"main\" disabled>Печать (2 листа)</button></div>\n    </div>\n  </div>\n  <div id=\"pages\"></div>\n  <footer class=\"site-foot\">NICS AI ECOSYSTEM powered by AI Byte Consult Ltd<br>Bitcoin Qnics · MIT</footer>\n</main>\n\n</body>\n</html>\n";
  function paperMain(window) {
    const document = window.document;
    window.BTQ_ORIGAMI = [{"id":"cat","name":"Кот","color":"#b9c0c9","steps":[{"label":"Положите лист печатью вниз","dir":null,"line":null,"polys":[{"p":[[1,1],[0,1],[0,0],[1,0]],"a":false}]},{"label":"Сложите уголок к центру","dir":"valley","line":[[0,0.5],[0.5,0]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true}]},{"label":"Второй уголок к центру","dir":"valley","line":[[0.5,0],[1,0.5]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Третий уголок к центру","dir":"valley","line":[[1,0.5],[0.5,1]],"polys":[{"p":[[0.5,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true}]},{"label":"Четвёртый уголок к центру","dir":"valley","line":[[0.5,1],[0,0.5]],"polys":[{"p":[[0.5,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true},{"p":[[0,0.5],[0.5,0.5],[0.5,1]],"a":true}]},{"label":"Переверните","dir":null,"line":null,"polys":[{"p":[[0.5,1],[0.5,0.5],[1,0.5]],"a":false},{"p":[[0.5,0.5],[0.5,1],[0,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5],[0.5,1]],"a":true}]},{"label":"Сложите пополам: верх к низу","dir":"valley","line":[[1,0.5],[0,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0,0.5]],"a":false},{"p":[[0,0.5],[0.5,0],[0.5,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Левый уголок вверх: ухо","dir":"valley","line":[[0.17,0.5],[0.4,0.05]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[1,0.5],[0.17,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.5,0.5],[0.17,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true}]},{"label":"Правый уголок вверх: ухо","dir":"valley","line":[[0.6,0.05],[0.83,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0],[0.65227,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.65227,0.15227],[0.83,0.5],[0.17,0.5]],"a":true},{"p":[[0.5,0],[0.65227,0.15227],[0.83,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.5,0.5],[0.17,0.5]],"a":true},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0],[0.65227,0.15227]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.65227,0.15227],[0.83,0.5],[0.73042,0.63778]],"a":false},{"p":[[0.83,0.5],[0.73042,0.63778],[0.65227,0.15227]],"a":true},{"p":[[0.83,0.5],[0.73042,0.63778],[0.65227,0.15227]],"a":false},{"p":[[0.65227,0.15227],[0.83,0.5],[0.73042,0.63778]],"a":true}]},{"label":"Кончик назад: подбородок","dir":"mountain","line":[[0,0.1],[1,0.1]],"polys":[{"p":[[0.6,0.1],[0.5,0.2],[0.5,0.1]],"a":false},{"p":[[0.5,0.1],[0.5,0.2],[0.4,0.1]],"a":false},{"p":[[0.4,0.1],[0.6,0.1],[0.5,0.2]],"a":true},{"p":[[0.6,0.1],[0.5,0.2],[0.4,0.1]],"a":false},{"p":[[0.6,0.1],[0.5,0.2],[0.5,0.1]],"a":true},{"p":[[0.4,0.1],[0.5,0.1],[0.5,0.2]],"a":true},{"p":[[0.5,0.1],[0.5,0.5],[0.17,0.5],[0.34773,0.15227],[0.4,0.1]],"a":false},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0.1],[0.6,0.1],[0.65227,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.4,0.1],[0.6,0.1],[0.65227,0.15227],[0.83,0.5],[0.17,0.5]],"a":true},{"p":[[0.6,0.1],[0.65227,0.15227],[0.83,0.5],[0.17,0.5],[0.34773,0.15227],[0.4,0.1]],"a":false},{"p":[[0.34773,0.15227],[0.4,0.1],[0.5,0.1],[0.5,0.5],[0.17,0.5]],"a":true},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0.1],[0.6,0.1],[0.65227,0.15227]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.65227,0.15227],[0.83,0.5],[0.73042,0.63778]],"a":false},{"p":[[0.83,0.5],[0.73042,0.63778],[0.65227,0.15227]],"a":true},{"p":[[0.83,0.5],[0.73042,0.63778],[0.65227,0.15227]],"a":false},{"p":[[0.65227,0.15227],[0.83,0.5],[0.73042,0.63778]],"a":true}]}],"creases":[{"a":[1,0.5],"b":[0.5,1],"k":"m","s":2},{"a":[0.5,1],"b":[0,0.5],"k":"m","s":3},{"a":[0,0.5],"b":[0.5,0],"k":"m","s":4},{"a":[0.5,0],"b":[1,0.5],"k":"m","s":5},{"a":[1,0.5],"b":[0,0.5],"k":"v","s":7},{"a":[0.17,0.5],"b":[0.34773,0.84773],"k":"v","s":8},{"a":[0,0.67],"b":[0.34773,0.84773],"k":"m","s":8},{"a":[0.17,0.5],"b":[0.34773,0.15227],"k":"m","s":8},{"a":[0,0.33],"b":[0.34773,0.15227],"k":"v","s":8},{"a":[0.65227,0.84773],"b":[0.83,0.5],"k":"v","s":9},{"a":[0.65227,0.84773],"b":[1,0.67],"k":"m","s":9},{"a":[0.65227,0.15227],"b":[0.83,0.5],"k":"m","s":9},{"a":[0.65227,0.15227],"b":[1,0.33],"k":"v","s":9},{"a":[0.4,0.9],"b":[0.6,0.9],"k":"m","s":10},{"a":[0.6,1],"b":[0.6,0.9],"k":"v","s":10},{"a":[0.4,0.9],"b":[0.4,1],"k":"v","s":10},{"a":[0.4,0.1],"b":[0.6,0.1],"k":"v","s":10},{"a":[0.4,0.1],"b":[0.4,0],"k":"m","s":10},{"a":[0.6,0],"b":[0.6,0.1],"k":"m","s":10}],"qr":{"view":"back","m":[0,-0.191664,0.191664,0,0.017068,0.986932],"mm":38.3},"words":{"x":0.165,"y":0.195,"w":0.67,"h":0.45},"decor":[{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.35421,0.15699],"b":[0.40328,0.10792],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.40328,0.10792],"b":[0.59672,0.10792],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.40328,0.10792],"b":[0.59672,0.10792],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.59672,0.10792],"b":[0.64579,0.15699],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.64579,0.15699],"b":[0.82074,0.49929],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.5]],"shape":{"t":"l","a":[0.64579,0.15699],"b":[0.82074,0.49929],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.5]],"shape":{"t":"l","a":[0.82074,0.49929],"b":[0.7352,0.61765],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.5]],"shape":{"t":"l","a":[0.7352,0.61765],"b":[0.71499,0.49208],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.5]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0,0.5],[0,0.67]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0,0.5],[0,0.67]],"shape":{"t":"l","a":[0.28501,0.49208],"b":[0.2648,0.61765],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0,0.5],[0,0.67]],"shape":{"t":"l","a":[0.2648,0.61765],"b":[0.17926,0.49929],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0,0.5],[0,0.67]],"shape":{"t":"l","a":[0.17926,0.49929],"b":[0.35421,0.15699],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.17926,0.49929],"b":[0.35421,0.15699],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"c","c":[0.4208,0.41191],"r":0.0396,"f":"#8fd16a"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"c","c":[0.5792,0.41191],"r":0.0396,"f":"#8fd16a"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"c","c":[0.4208,0.41191],"r":0.0165,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"c","c":[0.5792,0.41191],"r":0.0165,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"c","c":[0.5,0.32587],"r":0.0231,"f":"#e58fa0"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"c","c":[0.5,0.32587],"r":0.0231,"f":"#e58fa0"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.368,0.31511],"b":[0.2492,0.33662],"w":0.0053}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0,0.5],[0,0.67]],"shape":{"t":"l","a":[0.368,0.31511],"b":[0.2492,0.33662],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.368,0.29898],"b":[0.2492,0.28285],"w":0.0053}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0,0.5],[0,0.67]],"shape":{"t":"l","a":[0.368,0.29898],"b":[0.2492,0.28285],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.632,0.31511],"b":[0.7508,0.33662],"w":0.0053}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.5]],"shape":{"t":"l","a":[0.632,0.31511],"b":[0.7508,0.33662],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.632,0.29898],"b":[0.7508,0.28285],"w":0.0053}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.5]],"shape":{"t":"l","a":[0.632,0.29898],"b":[0.7508,0.28285],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5,0.30705],"b":[0.5,0.28822],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5,0.28822],"b":[0.49691,0.2807],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.5,0.28822],"b":[0.49691,0.2807],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.49691,0.2807],"b":[0.48845,0.27518],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.48845,0.27518],"b":[0.4769,0.27317],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.4769,0.27317],"b":[0.46535,0.27518],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.46535,0.27518],"b":[0.45689,0.2807],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.4,0.1],[0.4,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.45689,0.2807],"b":[0.4538,0.28822],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5,0.28822],"b":[0.50309,0.2807],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.50309,0.2807],"b":[0.51155,0.27518],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.51155,0.27518],"b":[0.5231,0.27317],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5231,0.27317],"b":[0.53465,0.27518],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.53465,0.27518],"b":[0.54311,0.2807],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.6,0],[0.6,0.1],[0.65227,0.15227]],"shape":{"t":"l","a":[0.54311,0.2807],"b":[0.5462,0.28822],"w":0.0053}}]},{"id":"fox","name":"Лиса","color":"#ec8b3c","steps":[{"label":"Положите лист печатью вниз","dir":null,"line":null,"polys":[{"p":[[1,1],[0,1],[0,0],[1,0]],"a":false}]},{"label":"Сложите уголок к центру","dir":"valley","line":[[0,0.5],[0.5,0]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true}]},{"label":"Второй уголок к центру","dir":"valley","line":[[0.5,0],[1,0.5]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Третий уголок к центру","dir":"valley","line":[[1,0.5],[0.5,1]],"polys":[{"p":[[0.5,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true}]},{"label":"Четвёртый уголок к центру","dir":"valley","line":[[0.5,1],[0,0.5]],"polys":[{"p":[[0.5,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true},{"p":[[0,0.5],[0.5,0.5],[0.5,1]],"a":true}]},{"label":"Переверните","dir":null,"line":null,"polys":[{"p":[[0.5,1],[0.5,0.5],[1,0.5]],"a":false},{"p":[[0.5,0.5],[0.5,1],[0,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5],[0.5,1]],"a":true}]},{"label":"Сложите пополам: верх к низу","dir":"valley","line":[[1,0.5],[0,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0,0.5]],"a":false},{"p":[[0,0.5],[0.5,0],[0.5,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Левый уголок вверх: ухо","dir":"valley","line":[[0.2,0.5],[0.42,0.04]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.2,0.5],[0.38333,0.11667]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0.38333,0.11667],[0.5,0],[1,0.5],[0.2,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0.2,0.5],[0.38333,0.11667]],"a":false},{"p":[[0.38333,0.11667],[0.5,0],[0.5,0.5],[0.2,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[0.2,0.5],[0.38333,0.11667],[0.32554,0.65569]],"a":false},{"p":[[0.38333,0.11667],[0.32554,0.65569],[0.2,0.5]],"a":true},{"p":[[0.2,0.5],[0.38333,0.11667],[0.32554,0.65569]],"a":false},{"p":[[0.38333,0.11667],[0.32554,0.65569],[0.2,0.5]],"a":true}]},{"label":"Правый уголок вверх: ухо","dir":"valley","line":[[0.58,0.04],[0.8,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.2,0.5],[0.38333,0.11667]],"a":false},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0],[0.61667,0.11667]],"a":false},{"p":[[0.38333,0.11667],[0.5,0],[0.61667,0.11667],[0.8,0.5],[0.2,0.5]],"a":true},{"p":[[0.5,0],[0.61667,0.11667],[0.8,0.5],[0.2,0.5],[0.38333,0.11667]],"a":false},{"p":[[0.38333,0.11667],[0.5,0],[0.5,0.5],[0.2,0.5]],"a":true},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0],[0.61667,0.11667]],"a":true},{"p":[[0.2,0.5],[0.38333,0.11667],[0.32554,0.65569]],"a":false},{"p":[[0.38333,0.11667],[0.32554,0.65569],[0.2,0.5]],"a":true},{"p":[[0.2,0.5],[0.38333,0.11667],[0.32554,0.65569]],"a":false},{"p":[[0.38333,0.11667],[0.32554,0.65569],[0.2,0.5]],"a":true},{"p":[[0.61667,0.11667],[0.8,0.5],[0.67446,0.65569]],"a":false},{"p":[[0.8,0.5],[0.67446,0.65569],[0.61667,0.11667]],"a":true},{"p":[[0.8,0.5],[0.67446,0.65569],[0.61667,0.11667]],"a":false},{"p":[[0.61667,0.11667],[0.8,0.5],[0.67446,0.65569]],"a":true}]}],"creases":[{"a":[1,0.5],"b":[0.5,1],"k":"m","s":2},{"a":[0.5,1],"b":[0,0.5],"k":"m","s":3},{"a":[0,0.5],"b":[0.5,0],"k":"m","s":4},{"a":[0.5,0],"b":[1,0.5],"k":"m","s":5},{"a":[1,0.5],"b":[0,0.5],"k":"v","s":7},{"a":[0.2,0.5],"b":[0.38333,0.88333],"k":"v","s":8},{"a":[0,0.7],"b":[0.38333,0.88333],"k":"m","s":8},{"a":[0.2,0.5],"b":[0.38333,0.11667],"k":"m","s":8},{"a":[0,0.3],"b":[0.38333,0.11667],"k":"v","s":8},{"a":[0.61667,0.88333],"b":[0.8,0.5],"k":"v","s":9},{"a":[0.61667,0.88333],"b":[1,0.7],"k":"m","s":9},{"a":[0.61667,0.11667],"b":[0.8,0.5],"k":"m","s":9},{"a":[0.61667,0.11667],"b":[1,0.3],"k":"v","s":9}],"qr":{"view":"back","m":[0,0.178873,-0.178873,0,0.98613,0.809498],"mm":35.8},"words":{"x":0.145,"y":0.155,"w":0.7,"h":0.47},"decor":[{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.38333,0.11667],[0.5,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.3893,0.12089],"b":[0.5,0.01018],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.5,0],[0.61667,0.11667]],"shape":{"t":"l","a":[0.3893,0.12089],"b":[0.5,0.01018],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.5,0],[0.61667,0.11667]],"shape":{"t":"l","a":[0.5,0.01018],"b":[0.6107,0.12089],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.5,0],[0.61667,0.11667]],"shape":{"t":"l","a":[0.6107,0.12089],"b":[0.79155,0.49901],"w":0.0048,"o":1}},{"m":[0.778462,0.627692,0.627692,-0.778462,0.063385,0.587077],"clip":[[0.61667,0.88333],[1,0.7],[1,0.5]],"shape":{"t":"l","a":[0.6107,0.12089],"b":[0.79155,0.49901],"w":0.0048,"o":1}},{"m":[0.778462,0.627692,0.627692,-0.778462,0.063385,0.587077],"clip":[[0.61667,0.88333],[1,0.7],[1,0.5]],"shape":{"t":"l","a":[0.79155,0.49901],"b":[0.67977,0.63764],"w":0.0048,"o":1}},{"m":[0.778462,0.627692,0.627692,-0.778462,0.063385,0.587077],"clip":[[0.61667,0.88333],[1,0.7],[1,0.5]],"shape":{"t":"l","a":[0.67977,0.63764],"b":[0.66424,0.4928],"w":0.0048,"o":1}},{"m":[0.778462,0.627692,0.627692,-0.778462,0.063385,0.587077],"clip":[[0.61667,0.88333],[1,0.7],[1,0.5]],"shape":{"t":"l","a":[0.66424,0.4928],"b":[0.33576,0.4928],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.5,0],[0.61667,0.11667]],"shape":{"t":"l","a":[0.66424,0.4928],"b":[0.33576,0.4928],"w":0.0048,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.38333,0.11667],[0.5,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.66424,0.4928],"b":[0.33576,0.4928],"w":0.0048,"o":1}},{"m":[0.778462,-0.627692,-0.627692,-0.778462,0.158154,1.214769],"clip":[[0.38333,0.88333],[0,0.5],[0,0.7]],"shape":{"t":"l","a":[0.66424,0.4928],"b":[0.33576,0.4928],"w":0.0048,"o":1}},{"m":[0.778462,-0.627692,-0.627692,-0.778462,0.158154,1.214769],"clip":[[0.38333,0.88333],[0,0.5],[0,0.7]],"shape":{"t":"l","a":[0.33576,0.4928],"b":[0.32023,0.63764],"w":0.0048,"o":1}},{"m":[0.778462,-0.627692,-0.627692,-0.778462,0.158154,1.214769],"clip":[[0.38333,0.88333],[0,0.5],[0,0.7]],"shape":{"t":"l","a":[0.32023,0.63764],"b":[0.20845,0.49901],"w":0.0048,"o":1}},{"m":[0.778462,-0.627692,-0.627692,-0.778462,0.158154,1.214769],"clip":[[0.38333,0.88333],[0,0.5],[0,0.7]],"shape":{"t":"l","a":[0.20845,0.49901],"b":[0.3893,0.12089],"w":0.0048,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.38333,0.11667],[0.5,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.20845,0.49901],"b":[0.3893,0.12089],"w":0.0048,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.38333,0.11667],[0.5,0],[0,0],[0,0.3]],"shape":{"t":"c","c":[0.416,0.34096],"r":0.027,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.5,0],[0.61667,0.11667]],"shape":{"t":"c","c":[0.584,0.34096],"r":0.027,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.5,0],[0.61667,0.11667]],"shape":{"t":"c","c":[0.5,0.03934],"r":0.027,"f":"#222"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.38333,0.11667],[0.5,0],[0,0],[0,0.3]],"shape":{"t":"c","c":[0.5,0.03934],"r":0.027,"f":"#222"}}]},{"id":"dog","name":"Собака","color":"#d8b48a","steps":[{"label":"Положите лист печатью вниз","dir":null,"line":null,"polys":[{"p":[[1,1],[0,1],[0,0],[1,0]],"a":false}]},{"label":"Сложите уголок к центру","dir":"valley","line":[[0,0.5],[0.5,0]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true}]},{"label":"Второй уголок к центру","dir":"valley","line":[[0.5,0],[1,0.5]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Третий уголок к центру","dir":"valley","line":[[1,0.5],[0.5,1]],"polys":[{"p":[[0.5,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true}]},{"label":"Четвёртый уголок к центру","dir":"valley","line":[[0.5,1],[0,0.5]],"polys":[{"p":[[0.5,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true},{"p":[[0,0.5],[0.5,0.5],[0.5,1]],"a":true}]},{"label":"Переверните","dir":null,"line":null,"polys":[{"p":[[0.5,1],[0.5,0.5],[1,0.5]],"a":false},{"p":[[0.5,0.5],[0.5,1],[0,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5],[0.5,1]],"a":true}]},{"label":"Сложите пополам: верх к низу","dir":"valley","line":[[1,0.5],[0,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0,0.5]],"a":false},{"p":[[0,0.5],[0.5,0],[0.5,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Левый уголок вниз: ухо","dir":"valley","line":[[0.22,0.5],[0.15,0.18]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.22,0.5],[0.18051,0.31949]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[1,0.5],[0.22,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0.22,0.5],[0.18051,0.31949]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[0.5,0.5],[0.22,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[0.22,0.5],[0.18051,0.31949],[0.41991,0.40815]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.22,0.5]],"a":true},{"p":[[0.22,0.5],[0.18051,0.31949],[0.41991,0.40815]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.22,0.5]],"a":true}]},{"label":"Правый уголок вниз: ухо","dir":"valley","line":[[0.85,0.18],[0.78,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.22,0.5],[0.18051,0.31949]],"a":false},{"p":[[0.78,0.5],[0.5,0.5],[0.5,0],[0.81949,0.31949]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[0.81949,0.31949],[0.78,0.5],[0.22,0.5]],"a":true},{"p":[[0.5,0],[0.81949,0.31949],[0.78,0.5],[0.22,0.5],[0.18051,0.31949]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[0.5,0.5],[0.22,0.5]],"a":true},{"p":[[0.78,0.5],[0.5,0.5],[0.5,0],[0.81949,0.31949]],"a":true},{"p":[[0.22,0.5],[0.18051,0.31949],[0.41991,0.40815]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.22,0.5]],"a":true},{"p":[[0.22,0.5],[0.18051,0.31949],[0.41991,0.40815]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.22,0.5]],"a":true},{"p":[[0.81949,0.31949],[0.78,0.5],[0.58009,0.40815]],"a":false},{"p":[[0.78,0.5],[0.58009,0.40815],[0.81949,0.31949]],"a":true},{"p":[[0.78,0.5],[0.58009,0.40815],[0.81949,0.31949]],"a":false},{"p":[[0.81949,0.31949],[0.78,0.5],[0.58009,0.40815]],"a":true}]},{"label":"Верх назад","dir":"mountain","line":[[1,0.44],[0,0.44]],"polys":[{"p":[[0.64942,0.44],[0.78,0.38],[0.79312,0.44]],"a":false},{"p":[[0.79312,0.44],[0.64942,0.44],[0.78,0.38]],"a":true},{"p":[[0.79312,0.44],[0.64942,0.44],[0.78,0.38]],"a":false},{"p":[[0.64942,0.44],[0.78,0.38],[0.79312,0.44]],"a":true},{"p":[[0.20687,0.44],[0.22,0.38],[0.35058,0.44]],"a":false},{"p":[[0.35058,0.44],[0.20688,0.44],[0.22,0.38]],"a":true},{"p":[[0.20688,0.44],[0.22,0.38],[0.35058,0.44]],"a":false},{"p":[[0.35058,0.44],[0.20687,0.44],[0.22,0.38]],"a":true},{"p":[[0.79313,0.44],[0.5,0.44],[0.5,0.38],[0.78,0.38]],"a":false},{"p":[[0.20688,0.44],[0.22,0.38],[0.5,0.38],[0.5,0.44]],"a":false},{"p":[[0.20687,0.44],[0.22,0.38],[0.78,0.38],[0.79313,0.44]],"a":true},{"p":[[0.20687,0.44],[0.22,0.38],[0.78,0.38],[0.79313,0.44]],"a":false},{"p":[[0.79313,0.44],[0.5,0.44],[0.5,0.38],[0.78,0.38]],"a":true},{"p":[[0.20688,0.44],[0.22,0.38],[0.5,0.38],[0.5,0.44]],"a":true},{"p":[[0.5,0],[0.5,0.44],[0.20688,0.44],[0.18051,0.31949]],"a":false},{"p":[[0.5,0.44],[0.5,0],[0.81949,0.31949],[0.79313,0.44]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[0.81949,0.31949],[0.79313,0.44],[0.20687,0.44]],"a":true},{"p":[[0.5,0],[0.81949,0.31949],[0.79313,0.44],[0.20687,0.44],[0.18051,0.31949]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[0.5,0.44],[0.20688,0.44]],"a":true},{"p":[[0.5,0.44],[0.5,0],[0.81949,0.31949],[0.79313,0.44]],"a":true},{"p":[[0.20687,0.44],[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44],[0.20688,0.44]],"a":true},{"p":[[0.20688,0.44],[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44],[0.20687,0.44]],"a":true},{"p":[[0.81949,0.31949],[0.79312,0.44],[0.64942,0.44],[0.58009,0.40815]],"a":false},{"p":[[0.64942,0.44],[0.58009,0.40815],[0.81949,0.31949],[0.79312,0.44]],"a":true},{"p":[[0.64942,0.44],[0.58009,0.40815],[0.81949,0.31949],[0.79312,0.44]],"a":false},{"p":[[0.81949,0.31949],[0.79312,0.44],[0.64942,0.44],[0.58009,0.40815]],"a":true}]},{"label":"Кончик вверх: нос","dir":"valley","line":[[0,0.1],[1,0.1]],"polys":[{"p":[[0.64942,0.44],[0.78,0.38],[0.79312,0.44]],"a":false},{"p":[[0.79312,0.44],[0.64942,0.44],[0.78,0.38]],"a":true},{"p":[[0.79312,0.44],[0.64942,0.44],[0.78,0.38]],"a":false},{"p":[[0.64942,0.44],[0.78,0.38],[0.79312,0.44]],"a":true},{"p":[[0.20687,0.44],[0.22,0.38],[0.35058,0.44]],"a":false},{"p":[[0.35058,0.44],[0.20688,0.44],[0.22,0.38]],"a":true},{"p":[[0.20688,0.44],[0.22,0.38],[0.35058,0.44]],"a":false},{"p":[[0.35058,0.44],[0.20687,0.44],[0.22,0.38]],"a":true},{"p":[[0.79313,0.44],[0.5,0.44],[0.5,0.38],[0.78,0.38]],"a":false},{"p":[[0.20688,0.44],[0.22,0.38],[0.5,0.38],[0.5,0.44]],"a":false},{"p":[[0.20687,0.44],[0.22,0.38],[0.78,0.38],[0.79313,0.44]],"a":true},{"p":[[0.20687,0.44],[0.22,0.38],[0.78,0.38],[0.79313,0.44]],"a":false},{"p":[[0.79313,0.44],[0.5,0.44],[0.5,0.38],[0.78,0.38]],"a":true},{"p":[[0.20688,0.44],[0.22,0.38],[0.5,0.38],[0.5,0.44]],"a":true},{"p":[[0.5,0],[0.5,0.44],[0.20688,0.44],[0.18051,0.31949]],"a":false},{"p":[[0.5,0.44],[0.5,0],[0.81949,0.31949],[0.79313,0.44]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[0.81949,0.31949],[0.79313,0.44],[0.20687,0.44]],"a":true},{"p":[[0.5,0],[0.81949,0.31949],[0.79313,0.44],[0.20687,0.44],[0.18051,0.31949]],"a":false},{"p":[[0.18051,0.31949],[0.5,0],[0.5,0.44],[0.20688,0.44]],"a":true},{"p":[[0.5,0.44],[0.5,0.1],[0.6,0.1],[0.81949,0.31949],[0.79313,0.44]],"a":true},{"p":[[0.20687,0.44],[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44],[0.20688,0.44]],"a":true},{"p":[[0.20688,0.44],[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44]],"a":false},{"p":[[0.18051,0.31949],[0.41991,0.40815],[0.35058,0.44],[0.20687,0.44]],"a":true},{"p":[[0.81949,0.31949],[0.79312,0.44],[0.64942,0.44],[0.58009,0.40815]],"a":false},{"p":[[0.64942,0.44],[0.58009,0.40815],[0.81949,0.31949],[0.79312,0.44]],"a":true},{"p":[[0.64942,0.44],[0.58009,0.40815],[0.81949,0.31949],[0.79312,0.44]],"a":false},{"p":[[0.81949,0.31949],[0.79312,0.44],[0.64942,0.44],[0.58009,0.40815]],"a":true},{"p":[[0.6,0.1],[0.5,0.2],[0.5,0.1]],"a":false}]}],"creases":[{"a":[1,0.5],"b":[0.5,1],"k":"m","s":2},{"a":[0.5,1],"b":[0,0.5],"k":"m","s":3},{"a":[0,0.5],"b":[0.5,0],"k":"m","s":4},{"a":[0.5,0],"b":[1,0.5],"k":"m","s":5},{"a":[1,0.5],"b":[0,0.5],"k":"v","s":7},{"a":[0.22,0.5],"b":[0.18051,0.68051],"k":"v","s":8},{"a":[0,0.72],"b":[0.18051,0.68051],"k":"m","s":8},{"a":[0.22,0.5],"b":[0.18051,0.31949],"k":"m","s":8},{"a":[0,0.28],"b":[0.18051,0.31949],"k":"v","s":8},{"a":[0.81949,0.68051],"b":[0.78,0.5],"k":"v","s":9},{"a":[0.81949,0.68051],"b":[1,0.72],"k":"m","s":9},{"a":[0.81949,0.31949],"b":[0.78,0.5],"k":"m","s":9},{"a":[0.81949,0.31949],"b":[1,0.28],"k":"v","s":9},{"a":[0.79313,0.56],"b":[0.20687,0.56],"k":"m","s":10},{"a":[0.94,0.70687],"b":[0.94,1],"k":"v","s":10},{"a":[0.06,1],"b":[0.06,0.70688],"k":"v","s":10},{"a":[0.79313,0.44],"b":[0.20687,0.44],"k":"v","s":10},{"a":[0.06,0],"b":[0.06,0.29312],"k":"m","s":10},{"a":[0.94,0.29313],"b":[0.94,0],"k":"m","s":10},{"a":[0.07629,0.5],"b":[0.20688,0.56],"k":"v","s":10},{"a":[0,0.57629],"b":[0.06,0.70688],"k":"m","s":10},{"a":[0.07629,0.5],"b":[0.20688,0.44],"k":"m","s":10},{"a":[0,0.42371],"b":[0.06,0.29312],"k":"v","s":10},{"a":[0.79312,0.56],"b":[0.92371,0.5],"k":"v","s":10},{"a":[0.94,0.70688],"b":[1,0.57629],"k":"m","s":10},{"a":[0.79313,0.44],"b":[0.92371,0.5],"k":"m","s":10},{"a":[0.94,0.29313],"b":[1,0.42371],"k":"v","s":10},{"a":[0.6,0],"b":[0.6,0.1],"k":"v","s":11}],"qr":{"view":"back","m":[0,-0.166815,0.166815,0,0.134379,0.988626],"mm":33.4},"words":{"x":0.215,"y":0.315,"w":0.57,"h":0.38},"decor":[{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.18051,0.31949],[0.5,0],[0.06,0],[0.06,0.29312]],"shape":{"t":"l","a":[0.1889,0.32194],"b":[0.5,0.01084],"w":0.0051,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.18051,0.31949],[0.5,0],[0.06,0],[0.06,0.29312]],"shape":{"t":"l","a":[0.5,0.01084],"b":[0.8111,0.32194],"w":0.0051,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[0.94,0],[0.6,0],[0.6,0.1],[0.81949,0.31949],[0.94,0.29313]],"shape":{"t":"l","a":[0.5,0.01084],"b":[0.8111,0.32194],"w":0.0051,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[0.94,0],[0.6,0],[0.6,0.1],[0.81949,0.31949],[0.94,0.29313]],"shape":{"t":"l","a":[0.8111,0.32194],"b":[0.78695,0.43233],"w":0.0051,"o":1}},{"m":[-0.417521,0.908667,0.908667,0.417521,0.871333,-0.197521],"clip":[[0.81949,0.68051],[0.94,0.70688],[1,0.57629],[1,0.5]],"shape":{"t":"l","a":[0.8111,0.32194],"b":[0.78695,0.43233],"w":0.0051,"o":1}},{"m":[-0.417521,0.908667,0.908667,0.417521,0.871333,-0.197521],"clip":[[0.81949,0.68051],[0.94,0.70688],[1,0.57629],[1,0.5]],"shape":{"t":"l","a":[0.78695,0.43233],"b":[0.21305,0.43233],"w":0.0051,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[0.94,0],[0.6,0],[0.6,0.1],[0.81949,0.31949],[0.94,0.29313]],"shape":{"t":"l","a":[0.78695,0.43233],"b":[0.21305,0.43233],"w":0.0051,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.18051,0.31949],[0.5,0],[0.06,0],[0.06,0.29312]],"shape":{"t":"l","a":[0.78695,0.43233],"b":[0.21305,0.43233],"w":0.0051,"o":1}},{"m":[-0.417521,-0.908667,-0.908667,0.417521,0.546188,0.711146],"clip":[[0.18051,0.68051],[0,0.5],[0,0.57629],[0.06,0.70688]],"shape":{"t":"l","a":[0.78695,0.43233],"b":[0.21305,0.43233],"w":0.0051,"o":1}},{"m":[-0.417521,-0.908667,-0.908667,0.417521,0.546188,0.711146],"clip":[[0.18051,0.68051],[0,0.5],[0,0.57629],[0.06,0.70688]],"shape":{"t":"l","a":[0.21305,0.43233],"b":[0.1889,0.32194],"w":0.0051,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.18051,0.31949],[0.5,0],[0.06,0],[0.06,0.29312]],"shape":{"t":"l","a":[0.21305,0.43233],"b":[0.1889,0.32194],"w":0.0051,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.18051,0.31949],[0.5,0],[0.06,0],[0.06,0.29312]],"shape":{"t":"c","c":[0.42332,0.308],"r":0.0319,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[0.94,0],[0.6,0],[0.6,0.1],[0.81949,0.31949],[0.94,0.29313]],"shape":{"t":"c","c":[0.57668,0.308],"r":0.0319,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[0.94,0],[0.6,0],[0.6,0.1],[0.81949,0.31949],[0.94,0.29313]],"shape":{"t":"c","c":[0.5,0.2332],"r":0.0288,"f":"#222"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.18051,0.31949],[0.5,0],[0.06,0],[0.06,0.29312]],"shape":{"t":"c","c":[0.5,0.2332],"r":0.0288,"f":"#222"}}]},{"id":"bear","name":"Мишка","color":"#9c6b45","steps":[{"label":"Положите лист печатью вниз","dir":null,"line":null,"polys":[{"p":[[1,1],[0,1],[0,0],[1,0]],"a":false}]},{"label":"Сложите уголок к центру","dir":"valley","line":[[0,0.5],[0.5,0]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true}]},{"label":"Второй уголок к центру","dir":"valley","line":[[0.5,0],[1,0.5]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Третий уголок к центру","dir":"valley","line":[[1,0.5],[0.5,1]],"polys":[{"p":[[0.5,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true}]},{"label":"Четвёртый уголок к центру","dir":"valley","line":[[0.5,1],[0,0.5]],"polys":[{"p":[[0.5,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true},{"p":[[0,0.5],[0.5,0.5],[0.5,1]],"a":true}]},{"label":"Переверните","dir":null,"line":null,"polys":[{"p":[[0.5,1],[0.5,0.5],[1,0.5]],"a":false},{"p":[[0.5,0.5],[0.5,1],[0,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5],[0.5,1]],"a":true}]},{"label":"Сложите пополам: верх к низу","dir":"valley","line":[[1,0.5],[0,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0,0.5]],"a":false},{"p":[[0,0.5],[0.5,0],[0.5,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Левый уголок вверх: ухо","dir":"valley","line":[[0.17,0.5],[0.4,0.05]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[1,0.5],[0.17,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.5,0.5],[0.17,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true}]},{"label":"Правый уголок вверх: ухо","dir":"valley","line":[[0.6,0.05],[0.83,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0],[0.65227,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.65227,0.15227],[0.83,0.5],[0.17,0.5]],"a":true},{"p":[[0.5,0],[0.65227,0.15227],[0.83,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.5,0.5],[0.17,0.5]],"a":true},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0],[0.65227,0.15227]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.26958,0.63778]],"a":false},{"p":[[0.34773,0.15227],[0.26958,0.63778],[0.17,0.5]],"a":true},{"p":[[0.65227,0.15227],[0.83,0.5],[0.73042,0.63778]],"a":false},{"p":[[0.83,0.5],[0.73042,0.63778],[0.65227,0.15227]],"a":true},{"p":[[0.83,0.5],[0.73042,0.63778],[0.65227,0.15227]],"a":false},{"p":[[0.65227,0.15227],[0.83,0.5],[0.73042,0.63778]],"a":true}]},{"label":"Кончики ушей назад","dir":"mountain","line":[[1,0.56778],[0,0.56778]],"polys":[{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":false},{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":true},{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":false},{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":true},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":false},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":true},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":false},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":true},{"p":[[0.5,0],[0.5,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0],[0.65227,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.65227,0.15227],[0.83,0.5],[0.17,0.5]],"a":true},{"p":[[0.5,0],[0.65227,0.15227],[0.83,0.5],[0.17,0.5],[0.34773,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.5,0],[0.5,0.5],[0.17,0.5]],"a":true},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0],[0.65227,0.15227]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778]],"a":false},{"p":[[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778],[0.17,0.5]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778]],"a":false},{"p":[[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778],[0.17,0.5]],"a":true},{"p":[[0.65227,0.15227],[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778]],"a":false},{"p":[[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778],[0.65227,0.15227]],"a":true},{"p":[[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778],[0.65227,0.15227]],"a":false},{"p":[[0.65227,0.15227],[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778]],"a":true}]},{"label":"Кончик назад","dir":"mountain","line":[[0,0.15],[1,0.15]],"polys":[{"p":[[0.65,0.15],[0.5,0.3],[0.5,0.15]],"a":false},{"p":[[0.5,0.15],[0.5,0.3],[0.35,0.15]],"a":false},{"p":[[0.35,0.15],[0.65,0.15],[0.5,0.3]],"a":true},{"p":[[0.65,0.15],[0.5,0.3],[0.35,0.15]],"a":false},{"p":[[0.65,0.15],[0.5,0.3],[0.5,0.15]],"a":true},{"p":[[0.35,0.15],[0.5,0.15],[0.5,0.3]],"a":true},{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":false},{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":true},{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":false},{"p":[[0.71916,0.56778],[0.73042,0.49778],[0.78101,0.56778]],"a":true},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":false},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":true},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":false},{"p":[[0.21899,0.56778],[0.26958,0.49778],[0.28084,0.56778]],"a":true},{"p":[[0.5,0.15],[0.5,0.5],[0.17,0.5],[0.34773,0.15227],[0.35,0.15]],"a":false},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0.15],[0.65,0.15],[0.65227,0.15227]],"a":false},{"p":[[0.34773,0.15227],[0.35,0.15],[0.65,0.15],[0.65227,0.15227],[0.83,0.5],[0.17,0.5]],"a":true},{"p":[[0.65,0.15],[0.65227,0.15227],[0.83,0.5],[0.17,0.5],[0.34773,0.15227],[0.35,0.15]],"a":false},{"p":[[0.34773,0.15227],[0.35,0.15],[0.5,0.15],[0.5,0.5],[0.17,0.5]],"a":true},{"p":[[0.83,0.5],[0.5,0.5],[0.5,0.15],[0.65,0.15],[0.65227,0.15227]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778]],"a":false},{"p":[[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778],[0.17,0.5]],"a":true},{"p":[[0.17,0.5],[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778]],"a":false},{"p":[[0.34773,0.15227],[0.28084,0.56778],[0.21899,0.56778],[0.17,0.5]],"a":true},{"p":[[0.65227,0.15227],[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778]],"a":false},{"p":[[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778],[0.65227,0.15227]],"a":true},{"p":[[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778],[0.65227,0.15227]],"a":false},{"p":[[0.65227,0.15227],[0.83,0.5],[0.78101,0.56778],[0.71916,0.56778]],"a":true}]}],"creases":[{"a":[1,0.5],"b":[0.5,1],"k":"m","s":2},{"a":[0.5,1],"b":[0,0.5],"k":"m","s":3},{"a":[0,0.5],"b":[0.5,0],"k":"m","s":4},{"a":[0.5,0],"b":[1,0.5],"k":"m","s":5},{"a":[1,0.5],"b":[0,0.5],"k":"v","s":7},{"a":[0.17,0.5],"b":[0.34773,0.84773],"k":"v","s":8},{"a":[0,0.67],"b":[0.34773,0.84773],"k":"m","s":8},{"a":[0.17,0.5],"b":[0.34773,0.15227],"k":"m","s":8},{"a":[0,0.33],"b":[0.34773,0.15227],"k":"v","s":8},{"a":[0.65227,0.84773],"b":[0.83,0.5],"k":"v","s":9},{"a":[0.65227,0.84773],"b":[1,0.67],"k":"m","s":9},{"a":[0.65227,0.15227],"b":[0.83,0.5],"k":"m","s":9},{"a":[0.65227,0.15227],"b":[1,0.33],"k":"v","s":9},{"a":[0.05013,0.55013],"b":[0.08637,0.5],"k":"v","s":10},{"a":[0.05013,0.55013],"b":[0,0.58637],"k":"m","s":10},{"a":[0.05013,0.44987],"b":[0.08637,0.5],"k":"m","s":10},{"a":[0.05013,0.44987],"b":[0,0.41363],"k":"v","s":10},{"a":[0.91363,0.5],"b":[0.94987,0.55013],"k":"v","s":10},{"a":[1,0.58637],"b":[0.94987,0.55013],"k":"m","s":10},{"a":[0.91363,0.5],"b":[0.94987,0.44987],"k":"m","s":10},{"a":[1,0.41363],"b":[0.94987,0.44987],"k":"v","s":10},{"a":[0.35,0.85],"b":[0.65,0.85],"k":"m","s":11},{"a":[0.65,1],"b":[0.65,0.85],"k":"v","s":11},{"a":[0.35,0.85],"b":[0.35,1],"k":"v","s":11},{"a":[0.35,0.15],"b":[0.65,0.15],"k":"v","s":11},{"a":[0.35,0.15],"b":[0.35,0],"k":"m","s":11},{"a":[0.65,0],"b":[0.65,0.15],"k":"m","s":11}],"qr":{"view":"back","m":[0,-0.185856,0.185856,0,0.012872,0.976328],"mm":37.2},"words":{"x":0.165,"y":0.195,"w":0.67,"h":0.45},"decor":[{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.35421,0.15699],"b":[0.35328,0.15792],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.35328,0.15792],"b":[0.64672,0.15792],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.35328,0.15792],"b":[0.64672,0.15792],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.64672,0.15792],"b":[0.64579,0.15699],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.64579,0.15699],"b":[0.82074,0.49929],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.58637],[0.94987,0.55013]],"shape":{"t":"l","a":[0.64579,0.15699],"b":[0.82074,0.49929],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.58637],[0.94987,0.55013]],"shape":{"t":"l","a":[0.82074,0.49929],"b":[0.77696,0.55986],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.58637],[0.94987,0.55013]],"shape":{"t":"l","a":[0.77696,0.55986],"b":[0.7259,0.55986],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.58637],[0.94987,0.55013]],"shape":{"t":"l","a":[0.7259,0.55986],"b":[0.71499,0.49208],"w":0.0053,"o":1}},{"m":[0.810493,0.585748,0.585748,-0.810493,0.034417,0.589076],"clip":[[0.65227,0.84773],[1,0.67],[1,0.58637],[0.94987,0.55013]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0.05013,0.55013],[0,0.58637],[0,0.67]],"shape":{"t":"l","a":[0.71499,0.49208],"b":[0.28501,0.49208],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0.05013,0.55013],[0,0.58637],[0,0.67]],"shape":{"t":"l","a":[0.28501,0.49208],"b":[0.2741,0.55986],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0.05013,0.55013],[0,0.58637],[0,0.67]],"shape":{"t":"l","a":[0.2741,0.55986],"b":[0.22304,0.55986],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0.05013,0.55013],[0,0.58637],[0,0.67]],"shape":{"t":"l","a":[0.22304,0.55986],"b":[0.17926,0.49929],"w":0.0053,"o":1}},{"m":[0.810493,-0.585748,-0.585748,-0.810493,0.15509,1.174824],"clip":[[0.34773,0.84773],[0.05013,0.55013],[0,0.58637],[0,0.67]],"shape":{"t":"l","a":[0.17926,0.49929],"b":[0.35421,0.15699],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.17926,0.49929],"b":[0.35421,0.15699],"w":0.0053,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"c","c":[0.4208,0.37978],"r":0.0297,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"c","c":[0.5792,0.37978],"r":0.0297,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"c","c":[0.5,0.27534],"r":0.0792,"f":"#e2c29f"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"c","c":[0.5,0.27534],"r":0.0792,"f":"#e2c29f"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"c","c":[0.5,0.29622],"r":0.0297,"f":"#222"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"c","c":[0.5,0.29622],"r":0.0297,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5,0.27742],"b":[0.5,0.2628],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5,0.2628],"b":[0.49691,0.25695],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.5,0.2628],"b":[0.49691,0.25695],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.49691,0.25695],"b":[0.48845,0.25267],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.48845,0.25267],"b":[0.4769,0.2511],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.4769,0.2511],"b":[0.46535,0.25267],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.46535,0.25267],"b":[0.45689,0.25695],"w":0.0053}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.34773,0.15227],[0.35,0.15],[0.35,0],[0,0],[0,0.33]],"shape":{"t":"l","a":[0.45689,0.25695],"b":[0.4538,0.2628],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5,0.2628],"b":[0.50309,0.25695],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.50309,0.25695],"b":[0.51155,0.25267],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.51155,0.25267],"b":[0.5231,0.2511],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.5231,0.2511],"b":[0.53465,0.25267],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.53465,0.25267],"b":[0.54311,0.25695],"w":0.0053}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.33],[1,0],[0.65,0],[0.65,0.15],[0.65227,0.15227]],"shape":{"t":"l","a":[0.54311,0.25695],"b":[0.5462,0.2628],"w":0.0053}}]},{"id":"pig","name":"Свинка","color":"#f4b3c0","steps":[{"label":"Положите лист печатью вниз","dir":null,"line":null,"polys":[{"p":[[1,1],[0,1],[0,0],[1,0]],"a":false}]},{"label":"Сложите уголок к центру","dir":"valley","line":[[0,0.5],[0.5,0]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true}]},{"label":"Второй уголок к центру","dir":"valley","line":[[0.5,0],[1,0.5]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Третий уголок к центру","dir":"valley","line":[[1,0.5],[0.5,1]],"polys":[{"p":[[0.5,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true}]},{"label":"Четвёртый уголок к центру","dir":"valley","line":[[0.5,1],[0,0.5]],"polys":[{"p":[[0.5,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true},{"p":[[0,0.5],[0.5,0.5],[0.5,1]],"a":true}]},{"label":"Переверните","dir":null,"line":null,"polys":[{"p":[[0.5,1],[0.5,0.5],[1,0.5]],"a":false},{"p":[[0.5,0.5],[0.5,1],[0,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5],[0.5,1]],"a":true}]},{"label":"Сложите пополам: верх к низу","dir":"valley","line":[[1,0.5],[0,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0,0.5]],"a":false},{"p":[[0,0.5],[0.5,0],[0.5,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Левое ухо вниз","dir":"valley","line":[[0.25,0.5],[0.1,0.3]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[1,0.5],[0.25,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[0.5,0.5],[0.25,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true}]},{"label":"Правое ухо вниз","dir":"valley","line":[[0.9,0.3],[0.75,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0],[0.85714,0.35714]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[0.85714,0.35714],[0.75,0.5],[0.25,0.5]],"a":true},{"p":[[0.5,0],[0.85714,0.35714],[0.75,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[0.5,0.5],[0.25,0.5]],"a":true},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0],[0.85714,0.35714]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true},{"p":[[0.85714,0.35714],[0.75,0.5],[0.68,0.26]],"a":false},{"p":[[0.75,0.5],[0.68,0.26],[0.85714,0.35714]],"a":true},{"p":[[0.75,0.5],[0.68,0.26],[0.85714,0.35714]],"a":false},{"p":[[0.85714,0.35714],[0.75,0.5],[0.68,0.26]],"a":true}]},{"label":"Кончик вверх","dir":"valley","line":[[0,0.16],[1,0.16]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0],[0.85714,0.35714]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[0.85714,0.35714],[0.75,0.5],[0.25,0.5]],"a":true},{"p":[[0.5,0],[0.85714,0.35714],[0.75,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[0.5,0.5],[0.25,0.5]],"a":true},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0.16],[0.66,0.16],[0.85714,0.35714]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true},{"p":[[0.85714,0.35714],[0.75,0.5],[0.68,0.26]],"a":false},{"p":[[0.75,0.5],[0.68,0.26],[0.85714,0.35714]],"a":true},{"p":[[0.75,0.5],[0.68,0.26],[0.85714,0.35714]],"a":false},{"p":[[0.85714,0.35714],[0.75,0.5],[0.68,0.26]],"a":true},{"p":[[0.66,0.16],[0.5,0.32],[0.5,0.16]],"a":false}]},{"label":"Кончик вниз: пятачок","dir":"valley","line":[[1,0.24],[0,0.24]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0],[0.85714,0.35714]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[0.85714,0.35714],[0.75,0.5],[0.25,0.5]],"a":true},{"p":[[0.5,0],[0.85714,0.35714],[0.75,0.5],[0.25,0.5],[0.14286,0.35714]],"a":false},{"p":[[0.14286,0.35714],[0.5,0],[0.5,0.5],[0.25,0.5]],"a":true},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0.16],[0.66,0.16],[0.85714,0.35714]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true},{"p":[[0.25,0.5],[0.14286,0.35714],[0.32,0.26]],"a":false},{"p":[[0.14286,0.35714],[0.32,0.26],[0.25,0.5]],"a":true},{"p":[[0.85714,0.35714],[0.75,0.5],[0.68,0.26]],"a":false},{"p":[[0.75,0.5],[0.68,0.26],[0.85714,0.35714]],"a":true},{"p":[[0.75,0.5],[0.68,0.26],[0.85714,0.35714]],"a":false},{"p":[[0.85714,0.35714],[0.75,0.5],[0.68,0.26]],"a":true},{"p":[[0.66,0.16],[0.58,0.24],[0.5,0.24],[0.5,0.16]],"a":false},{"p":[[0.5,0.24],[0.5,0.16],[0.58,0.24]],"a":true}]}],"creases":[{"a":[1,0.5],"b":[0.5,1],"k":"m","s":2},{"a":[0.5,1],"b":[0,0.5],"k":"m","s":3},{"a":[0,0.5],"b":[0.5,0],"k":"m","s":4},{"a":[0.5,0],"b":[1,0.5],"k":"m","s":5},{"a":[1,0.5],"b":[0,0.5],"k":"v","s":7},{"a":[0.25,0.5],"b":[0.14286,0.64286],"k":"v","s":8},{"a":[0,0.75],"b":[0.14286,0.64286],"k":"m","s":8},{"a":[0.25,0.5],"b":[0.14286,0.35714],"k":"m","s":8},{"a":[0,0.25],"b":[0.14286,0.35714],"k":"v","s":8},{"a":[0.85714,0.64286],"b":[0.75,0.5],"k":"v","s":9},{"a":[0.85714,0.64286],"b":[1,0.75],"k":"m","s":9},{"a":[0.85714,0.35714],"b":[0.75,0.5],"k":"m","s":9},{"a":[0.85714,0.35714],"b":[1,0.25],"k":"v","s":9},{"a":[0.66,0],"b":[0.66,0.16],"k":"v","s":10},{"a":[0.58,0.08],"b":[0.58,0],"k":"m","s":11}],"qr":{"view":"back","m":[0,-0.22,0.22,0,0.017381,0.985],"mm":44},"words":{"x":0.215,"y":0.315,"w":0.57,"h":0.38},"decor":[{"m":[-0.96,-0.28,-0.28,0.96,0.38,0.34],"clip":[[0.14286,0.64286],[0,0.5],[0,0.75]],"shape":{"t":"l","a":[0.15417,0.35795],"b":[0.5,0.01212],"w":0.0057,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"l","a":[0.15417,0.35795],"b":[0.5,0.01212],"w":0.0057,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"l","a":[0.5,0.01212],"b":[0.84583,0.35795],"w":0.0057,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.66,0],[0.66,0.16],[0.85714,0.35714]],"shape":{"t":"l","a":[0.5,0.01212],"b":[0.84583,0.35795],"w":0.0057,"o":1}},{"m":[-0.96,0.28,0.28,0.96,1.58,0.06],"clip":[[0.85714,0.64286],[1,0.75],[1,0.5]],"shape":{"t":"l","a":[0.5,0.01212],"b":[0.84583,0.35795],"w":0.0057,"o":1}},{"m":[-0.96,0.28,0.28,0.96,1.58,0.06],"clip":[[0.85714,0.64286],[1,0.75],[1,0.5]],"shape":{"t":"l","a":[0.84583,0.35795],"b":[0.74571,0.49143],"w":0.0057,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.66,0],[0.66,0.16],[0.85714,0.35714]],"shape":{"t":"l","a":[0.84583,0.35795],"b":[0.74571,0.49143],"w":0.0057,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.66,0],[0.66,0.16],[0.85714,0.35714]],"shape":{"t":"l","a":[0.74571,0.49143],"b":[0.25429,0.49143],"w":0.0057,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"l","a":[0.74571,0.49143],"b":[0.25429,0.49143],"w":0.0057,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"l","a":[0.25429,0.49143],"b":[0.15417,0.35795],"w":0.0057,"o":1}},{"m":[-0.96,-0.28,-0.28,0.96,0.38,0.34],"clip":[[0.14286,0.64286],[0,0.5],[0,0.75]],"shape":{"t":"l","a":[0.25429,0.49143],"b":[0.15417,0.35795],"w":0.0057,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"c","c":[0.41429,0.37],"r":0.025,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.66,0],[0.66,0.16],[0.85714,0.35714]],"shape":{"t":"c","c":[0.58571,0.37],"r":0.025,"f":"#222"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"c","c":[0.32143,0.26],"r":0.0357,"f":"#ee8fa6"}},{"m":[-0.96,-0.28,-0.28,0.96,0.38,0.34],"clip":[[0.14286,0.64286],[0,0.5],[0,0.75]],"shape":{"t":"c","c":[0.32143,0.26],"r":0.0357,"f":"#ee8fa6"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.66,0],[0.66,0.16],[0.85714,0.35714]],"shape":{"t":"c","c":[0.67857,0.26],"r":0.0357,"f":"#ee8fa6"}},{"m":[-0.96,0.28,0.28,0.96,1.58,0.06],"clip":[[0.85714,0.64286],[1,0.75],[1,0.5]],"shape":{"t":"c","c":[0.67857,0.26],"r":0.0357,"f":"#ee8fa6"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.66,0],[0.66,0.16],[0.85714,0.35714]],"shape":{"t":"c","c":[0.5,0.2875],"r":0.0536,"f":"#ee8fa6"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"c","c":[0.5,0.2875],"r":0.0536,"f":"#ee8fa6"}},{"m":[0,1,1,0,0.34,-0.5],"clip":[[0.58,0],[0.5,0],[0.58,0.08]],"shape":{"t":"c","c":[0.5,0.2875],"r":0.0536,"f":"#ee8fa6"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.14286,0.35714],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"c","c":[0.47857,0.2875],"r":0.0114,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.66,0],[0.66,0.16],[0.85714,0.35714]],"shape":{"t":"c","c":[0.52143,0.2875],"r":0.0114,"f":"#222"}}]},{"id":"koala","name":"Коала","color":"#a3abb5","steps":[{"label":"Положите лист печатью вниз","dir":null,"line":null,"polys":[{"p":[[1,1],[0,1],[0,0],[1,0]],"a":false}]},{"label":"Сложите уголок к центру","dir":"valley","line":[[0,0.5],[0.5,0]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true}]},{"label":"Второй уголок к центру","dir":"valley","line":[[0.5,0],[1,0.5]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Третий уголок к центру","dir":"valley","line":[[1,0.5],[0.5,1]],"polys":[{"p":[[0.5,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true}]},{"label":"Четвёртый уголок к центру","dir":"valley","line":[[0.5,1],[0,0.5]],"polys":[{"p":[[0.5,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true},{"p":[[0,0.5],[0.5,0.5],[0.5,1]],"a":true}]},{"label":"Переверните","dir":null,"line":null,"polys":[{"p":[[0.5,1],[0.5,0.5],[1,0.5]],"a":false},{"p":[[0.5,0.5],[0.5,1],[0,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5],[0.5,1]],"a":true}]},{"label":"Сложите пополам: верх к низу","dir":"valley","line":[[1,0.5],[0,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0,0.5]],"a":false},{"p":[[0,0.5],[0.5,0],[0.5,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Левый уголок вверх: ухо","dir":"valley","line":[[0.2,0.5],[0.26,0.3]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.2,0.5],[0.28571,0.21429]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0.28571,0.21429],[0.5,0],[1,0.5],[0.2,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0.2,0.5],[0.28571,0.21429]],"a":false},{"p":[[0.28571,0.21429],[0.5,0],[0.5,0.5],[0.2,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.36697,0.61009]],"a":false},{"p":[[0.28571,0.21429],[0.36697,0.61009],[0.2,0.5]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.36697,0.61009]],"a":false},{"p":[[0.28571,0.21429],[0.36697,0.61009],[0.2,0.5]],"a":true}]},{"label":"Правый уголок вверх: ухо","dir":"valley","line":[[0.74,0.3],[0.8,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.2,0.5],[0.28571,0.21429]],"a":false},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0],[0.71429,0.21429]],"a":false},{"p":[[0.28571,0.21429],[0.5,0],[0.71429,0.21429],[0.8,0.5],[0.2,0.5]],"a":true},{"p":[[0.5,0],[0.71429,0.21429],[0.8,0.5],[0.2,0.5],[0.28571,0.21429]],"a":false},{"p":[[0.28571,0.21429],[0.5,0],[0.5,0.5],[0.2,0.5]],"a":true},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0],[0.71429,0.21429]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.36697,0.61009]],"a":false},{"p":[[0.28571,0.21429],[0.36697,0.61009],[0.2,0.5]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.36697,0.61009]],"a":false},{"p":[[0.28571,0.21429],[0.36697,0.61009],[0.2,0.5]],"a":true},{"p":[[0.71429,0.21429],[0.8,0.5],[0.63303,0.61009]],"a":false},{"p":[[0.8,0.5],[0.63303,0.61009],[0.71429,0.21429]],"a":true},{"p":[[0.8,0.5],[0.63303,0.61009],[0.71429,0.21429]],"a":false},{"p":[[0.71429,0.21429],[0.8,0.5],[0.63303,0.61009]],"a":true}]},{"label":"Кончики ушей назад","dir":"mountain","line":[[1,0.56009],[0,0.56009]],"polys":[{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":false},{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":true},{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":false},{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":true},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":false},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":true},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":false},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":true},{"p":[[0.5,0],[0.5,0.5],[0.2,0.5],[0.28571,0.21429]],"a":false},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0],[0.71429,0.21429]],"a":false},{"p":[[0.28571,0.21429],[0.5,0],[0.71429,0.21429],[0.8,0.5],[0.2,0.5]],"a":true},{"p":[[0.5,0],[0.71429,0.21429],[0.8,0.5],[0.2,0.5],[0.28571,0.21429]],"a":false},{"p":[[0.28571,0.21429],[0.5,0],[0.5,0.5],[0.2,0.5]],"a":true},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0],[0.71429,0.21429]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009]],"a":false},{"p":[[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009],[0.2,0.5]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009]],"a":false},{"p":[[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009],[0.2,0.5]],"a":true},{"p":[[0.71429,0.21429],[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009]],"a":false},{"p":[[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009],[0.71429,0.21429]],"a":true},{"p":[[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009],[0.71429,0.21429]],"a":false},{"p":[[0.71429,0.21429],[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009]],"a":true}]},{"label":"Кончик назад","dir":"mountain","line":[[0,0.1],[1,0.1]],"polys":[{"p":[[0.6,0.1],[0.5,0.2],[0.5,0.1]],"a":false},{"p":[[0.5,0.1],[0.5,0.2],[0.4,0.1]],"a":false},{"p":[[0.4,0.1],[0.6,0.1],[0.5,0.2]],"a":true},{"p":[[0.6,0.1],[0.5,0.2],[0.4,0.1]],"a":false},{"p":[[0.6,0.1],[0.5,0.2],[0.5,0.1]],"a":true},{"p":[[0.4,0.1],[0.5,0.1],[0.5,0.2]],"a":true},{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":false},{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":true},{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":false},{"p":[[0.64329,0.56009],[0.63303,0.51009],[0.70886,0.56009]],"a":true},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":false},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":true},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":false},{"p":[[0.29114,0.56009],[0.36697,0.51009],[0.35671,0.56009]],"a":true},{"p":[[0.5,0.1],[0.5,0.5],[0.2,0.5],[0.28571,0.21429],[0.4,0.1]],"a":false},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0.1],[0.6,0.1],[0.71429,0.21429]],"a":false},{"p":[[0.28571,0.21429],[0.4,0.1],[0.6,0.1],[0.71429,0.21429],[0.8,0.5],[0.2,0.5]],"a":true},{"p":[[0.6,0.1],[0.71429,0.21429],[0.8,0.5],[0.2,0.5],[0.28571,0.21429],[0.4,0.1]],"a":false},{"p":[[0.28571,0.21429],[0.4,0.1],[0.5,0.1],[0.5,0.5],[0.2,0.5]],"a":true},{"p":[[0.8,0.5],[0.5,0.5],[0.5,0.1],[0.6,0.1],[0.71429,0.21429]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009]],"a":false},{"p":[[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009],[0.2,0.5]],"a":true},{"p":[[0.2,0.5],[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009]],"a":false},{"p":[[0.28571,0.21429],[0.35671,0.56009],[0.29114,0.56009],[0.2,0.5]],"a":true},{"p":[[0.71429,0.21429],[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009]],"a":false},{"p":[[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009],[0.71429,0.21429]],"a":true},{"p":[[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009],[0.71429,0.21429]],"a":false},{"p":[[0.71429,0.21429],[0.8,0.5],[0.70886,0.56009],[0.64329,0.56009]],"a":true}]}],"creases":[{"a":[1,0.5],"b":[0.5,1],"k":"m","s":2},{"a":[0.5,1],"b":[0,0.5],"k":"m","s":3},{"a":[0,0.5],"b":[0.5,0],"k":"m","s":4},{"a":[0.5,0],"b":[1,0.5],"k":"m","s":5},{"a":[1,0.5],"b":[0,0.5],"k":"v","s":7},{"a":[0.2,0.5],"b":[0.28571,0.78571],"k":"v","s":8},{"a":[0,0.7],"b":[0.28571,0.78571],"k":"m","s":8},{"a":[0.2,0.5],"b":[0.28571,0.21429],"k":"m","s":8},{"a":[0,0.3],"b":[0.28571,0.21429],"k":"v","s":8},{"a":[0.71429,0.78571],"b":[0.8,0.5],"k":"v","s":9},{"a":[0.71429,0.78571],"b":[1,0.7],"k":"m","s":9},{"a":[0.71429,0.21429],"b":[0.8,0.5],"k":"m","s":9},{"a":[0.71429,0.21429],"b":[1,0.3],"k":"v","s":9},{"a":[0.03609,0.53609],"b":[0.09083,0.5],"k":"v","s":10},{"a":[0.03609,0.53609],"b":[0,0.59083],"k":"m","s":10},{"a":[0.03609,0.46391],"b":[0.09083,0.5],"k":"m","s":10},{"a":[0.03609,0.46391],"b":[0,0.40917],"k":"v","s":10},{"a":[0.90917,0.5],"b":[0.96391,0.53609],"k":"v","s":10},{"a":[1,0.59083],"b":[0.96391,0.53609],"k":"m","s":10},{"a":[0.90917,0.5],"b":[0.96391,0.46391],"k":"m","s":10},{"a":[1,0.40917],"b":[0.96391,0.46391],"k":"v","s":10},{"a":[0.4,0.9],"b":[0.6,0.9],"k":"m","s":11},{"a":[0.6,1],"b":[0.6,0.9],"k":"v","s":11},{"a":[0.4,0.9],"b":[0.4,1],"k":"v","s":11},{"a":[0.4,0.1],"b":[0.6,0.1],"k":"v","s":11},{"a":[0.4,0.1],"b":[0.4,0],"k":"m","s":11},{"a":[0.6,0],"b":[0.6,0.1],"k":"m","s":11}],"qr":{"view":"back","m":[0,-0.2024,0.2024,0,0.0198,0.9862],"mm":40.5},"words":{"x":0.175,"y":0.225,"w":0.64,"h":0.43},"decor":[{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.29209,0.21809],"b":[0.40298,0.1072],"w":0.0048,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.40298,0.1072],"b":[0.59702,0.1072],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.40298,0.1072],"b":[0.59702,0.1072],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.59702,0.1072],"b":[0.70791,0.21809],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.70791,0.21809],"b":[0.79156,0.49694],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"l","a":[0.70791,0.21809],"b":[0.79156,0.49694],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"l","a":[0.79156,0.49694],"b":[0.7067,0.55289],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"l","a":[0.7067,0.55289],"b":[0.64916,0.55289],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"l","a":[0.64916,0.55289],"b":[0.64358,0.52567],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,1.077401,1.309275],"clip":[[0.96391,0.46391],[1,0.5],[1,0.40917]],"shape":{"t":"l","a":[0.64916,0.55289],"b":[0.64358,0.52567],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,1.077401,1.309275],"clip":[[0.96391,0.46391],[1,0.5],[1,0.40917]],"shape":{"t":"l","a":[0.64358,0.52567],"b":[0.65602,0.53388],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"l","a":[0.64358,0.52567],"b":[0.65602,0.53388],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"l","a":[0.65602,0.53388],"b":[0.66446,0.4928],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"l","a":[0.66446,0.4928],"b":[0.33554,0.4928],"w":0.0048,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.66446,0.4928],"b":[0.33554,0.4928],"w":0.0048,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.66446,0.4928],"b":[0.33554,0.4928],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"l","a":[0.66446,0.4928],"b":[0.33554,0.4928],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"l","a":[0.33554,0.4928],"b":[0.34398,0.53388],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"l","a":[0.34398,0.53388],"b":[0.35642,0.52567],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,-0.62786,0.474413],"clip":[[0,0.40917],[0,0.5],[0.03609,0.46391]],"shape":{"t":"l","a":[0.34398,0.53388],"b":[0.35642,0.52567],"w":0.0048,"o":1}},{"m":[0.550459,0.834862,0.834862,-0.550459,-0.62786,0.474413],"clip":[[0,0.40917],[0,0.5],[0.03609,0.46391]],"shape":{"t":"l","a":[0.35642,0.52567],"b":[0.35084,0.55289],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"l","a":[0.35642,0.52567],"b":[0.35084,0.55289],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"l","a":[0.35084,0.55289],"b":[0.2933,0.55289],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"l","a":[0.2933,0.55289],"b":[0.20844,0.49694],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"l","a":[0.20844,0.49694],"b":[0.29209,0.21809],"w":0.0048,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.20844,0.49694],"b":[0.29209,0.21809],"w":0.0048,"o":1}},{"m":[0.550459,-0.834862,-0.834862,-0.550459,0.307339,1.142202],"clip":[[0.28571,0.78571],[0.03609,0.53609],[0,0.59083],[0,0.7]],"shape":{"t":"c","c":[0.278,0.46807],"r":0.042,"f":"#e9ecef"}},{"m":[0.550459,0.834862,0.834862,-0.550459,0.142202,0.307339],"clip":[[0.71429,0.78571],[1,0.7],[1,0.59083],[0.96391,0.53609]],"shape":{"t":"c","c":[0.722,0.46807],"r":0.042,"f":"#e9ecef"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"c","c":[0.428,0.35765],"r":0.021,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"c","c":[0.572,0.35765],"r":0.021,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"c","c":[0.5,0.27483],"r":0.051,"f":"#2b2b2b"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"c","c":[0.5,0.27483],"r":0.051,"f":"#2b2b2b"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.5,0.23573],"b":[0.5,0.21801],"w":0.0048}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.5,0.21801],"b":[0.49691,0.21093],"w":0.0048}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.5,0.21801],"b":[0.49691,0.21093],"w":0.0048}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.49691,0.21093],"b":[0.48845,0.20574],"w":0.0048}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.48845,0.20574],"b":[0.4769,0.20384],"w":0.0048}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.4769,0.20384],"b":[0.46535,0.20574],"w":0.0048}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.46535,0.20574],"b":[0.45689,0.21093],"w":0.0048}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.28571,0.21429],[0.4,0.1],[0.4,0],[0,0],[0,0.3]],"shape":{"t":"l","a":[0.45689,0.21093],"b":[0.4538,0.21801],"w":0.0048}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.5,0.21801],"b":[0.50309,0.21093],"w":0.0048}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.50309,0.21093],"b":[0.51155,0.20574],"w":0.0048}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.51155,0.20574],"b":[0.5231,0.20384],"w":0.0048}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.5231,0.20384],"b":[0.53465,0.20574],"w":0.0048}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.53465,0.20574],"b":[0.54311,0.21093],"w":0.0048}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.3],[1,0],[0.6,0],[0.6,0.1],[0.71429,0.21429]],"shape":{"t":"l","a":[0.54311,0.21093],"b":[0.5462,0.21801],"w":0.0048}}]},{"id":"kangaroo","name":"Кенгуру","color":"#c98a50","steps":[{"label":"Положите лист печатью вниз","dir":null,"line":null,"polys":[{"p":[[1,1],[0,1],[0,0],[1,0]],"a":false}]},{"label":"Сложите уголок к центру","dir":"valley","line":[[0,0.5],[0.5,0]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true}]},{"label":"Второй уголок к центру","dir":"valley","line":[[0.5,0],[1,0.5]],"polys":[{"p":[[1,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Третий уголок к центру","dir":"valley","line":[[1,0.5],[0.5,1]],"polys":[{"p":[[0.5,1],[0,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true}]},{"label":"Четвёртый уголок к центру","dir":"valley","line":[[0.5,1],[0,0.5]],"polys":[{"p":[[0.5,1],[0,0.5],[0.5,0],[1,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[1,0.5],[0.5,1],[0.5,0.5]],"a":true},{"p":[[0,0.5],[0.5,0.5],[0.5,1]],"a":true}]},{"label":"Переверните","dir":null,"line":null,"polys":[{"p":[[0.5,1],[0.5,0.5],[1,0.5]],"a":false},{"p":[[0.5,0.5],[0.5,1],[0,0.5]],"a":false},{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5],[0.5,1]],"a":true}]},{"label":"Сложите пополам: верх к низу","dir":"valley","line":[[1,0.5],[0,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0,0.5]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0,0.5],[0.5,0],[1,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0,0.5]],"a":false},{"p":[[0,0.5],[0.5,0],[0.5,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true}]},{"label":"Левый уголок вверх: ухо","dir":"valley","line":[[0.25,0.5],[0.38,0.08]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.25,0.5],[0.36207,0.13793]],"a":false},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":false},{"p":[[0.36207,0.13793],[0.5,0],[1,0.5],[0.25,0.5]],"a":true},{"p":[[0.5,0],[1,0.5],[0.25,0.5],[0.36207,0.13793]],"a":false},{"p":[[0.36207,0.13793],[0.5,0],[0.5,0.5],[0.25,0.5]],"a":true},{"p":[[1,0.5],[0.5,0.5],[0.5,0]],"a":true},{"p":[[0.25,0.5],[0.36207,0.13793],[0.45629,0.64123]],"a":false},{"p":[[0.36207,0.13793],[0.45629,0.64123],[0.25,0.5]],"a":true},{"p":[[0.25,0.5],[0.36207,0.13793],[0.45629,0.64123]],"a":false},{"p":[[0.36207,0.13793],[0.45629,0.64123],[0.25,0.5]],"a":true}]},{"label":"Правый уголок вверх: ухо","dir":"valley","line":[[0.62,0.08],[0.75,0.5]],"polys":[{"p":[[0.5,0],[0.5,0.5],[0.25,0.5],[0.36207,0.13793]],"a":false},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0],[0.63793,0.13793]],"a":false},{"p":[[0.36207,0.13793],[0.5,0],[0.63793,0.13793],[0.75,0.5],[0.25,0.5]],"a":true},{"p":[[0.5,0],[0.63793,0.13793],[0.75,0.5],[0.25,0.5],[0.36207,0.13793]],"a":false},{"p":[[0.36207,0.13793],[0.5,0],[0.5,0.5],[0.25,0.5]],"a":true},{"p":[[0.75,0.5],[0.5,0.5],[0.5,0],[0.63793,0.13793]],"a":true},{"p":[[0.25,0.5],[0.36207,0.13793],[0.45629,0.64123]],"a":false},{"p":[[0.36207,0.13793],[0.45629,0.64123],[0.25,0.5]],"a":true},{"p":[[0.25,0.5],[0.36207,0.13793],[0.45629,0.64123]],"a":false},{"p":[[0.36207,0.13793],[0.45629,0.64123],[0.25,0.5]],"a":true},{"p":[[0.63793,0.13793],[0.75,0.5],[0.54371,0.64123]],"a":false},{"p":[[0.75,0.5],[0.54371,0.64123],[0.63793,0.13793]],"a":true},{"p":[[0.75,0.5],[0.54371,0.64123],[0.63793,0.13793]],"a":false},{"p":[[0.63793,0.13793],[0.75,0.5],[0.54371,0.64123]],"a":true}]}],"creases":[{"a":[1,0.5],"b":[0.5,1],"k":"m","s":2},{"a":[0.5,1],"b":[0,0.5],"k":"m","s":3},{"a":[0,0.5],"b":[0.5,0],"k":"m","s":4},{"a":[0.5,0],"b":[1,0.5],"k":"m","s":5},{"a":[1,0.5],"b":[0,0.5],"k":"v","s":7},{"a":[0.25,0.5],"b":[0.36207,0.86207],"k":"v","s":8},{"a":[0,0.75],"b":[0.36207,0.86207],"k":"m","s":8},{"a":[0.25,0.5],"b":[0.36207,0.13793],"k":"m","s":8},{"a":[0,0.25],"b":[0.36207,0.13793],"k":"v","s":8},{"a":[0.63793,0.86207],"b":[0.75,0.5],"k":"v","s":9},{"a":[0.63793,0.86207],"b":[1,0.75],"k":"m","s":9},{"a":[0.63793,0.13793],"b":[0.75,0.5],"k":"m","s":9},{"a":[0.63793,0.13793],"b":[1,0.25],"k":"v","s":9}],"qr":{"view":"back","m":[0,-0.167404,0.167404,0,0.017666,0.988666],"mm":33.5},"words":{"x":0.145,"y":0.155,"w":0.7,"h":0.47},"decor":[{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.36207,0.13793],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"l","a":[0.36736,0.14112],"b":[0.5,0.00849],"w":0.004,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.5,0],[0.63793,0.13793]],"shape":{"t":"l","a":[0.36736,0.14112],"b":[0.5,0.00849],"w":0.004,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.5,0],[0.63793,0.13793]],"shape":{"t":"l","a":[0.5,0.00849],"b":[0.63264,0.14112],"w":0.004,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.5,0],[0.63793,0.13793]],"shape":{"t":"l","a":[0.63264,0.14112],"b":[0.74296,0.49755],"w":0.004,"o":1}},{"m":[0.564925,0.825142,0.825142,-0.564925,0.163735,0.413606],"clip":[[0.63793,0.86207],[1,0.75],[1,0.5]],"shape":{"t":"l","a":[0.63264,0.14112],"b":[0.74296,0.49755],"w":0.004,"o":1}},{"m":[0.564925,0.825142,0.825142,-0.564925,0.163735,0.413606],"clip":[[0.63793,0.86207],[1,0.75],[1,0.5]],"shape":{"t":"l","a":[0.74296,0.49755],"b":[0.55228,0.6281],"w":0.004,"o":1}},{"m":[0.564925,0.825142,0.825142,-0.564925,0.163735,0.413606],"clip":[[0.63793,0.86207],[1,0.75],[1,0.5]],"shape":{"t":"l","a":[0.55228,0.6281],"b":[0.57738,0.494],"w":0.004,"o":1}},{"m":[0.564925,0.825142,0.825142,-0.564925,0.163735,0.413606],"clip":[[0.63793,0.86207],[1,0.75],[1,0.5]],"shape":{"t":"l","a":[0.57738,0.494],"b":[0.42262,0.494],"w":0.004,"o":1}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.5,0],[0.63793,0.13793]],"shape":{"t":"l","a":[0.57738,0.494],"b":[0.42262,0.494],"w":0.004,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.36207,0.13793],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"l","a":[0.57738,0.494],"b":[0.42262,0.494],"w":0.004,"o":1}},{"m":[0.564925,-0.825142,-0.825142,-0.564925,0.27134,1.238748],"clip":[[0.36207,0.86207],[0,0.5],[0,0.75]],"shape":{"t":"l","a":[0.57738,0.494],"b":[0.42262,0.494],"w":0.004,"o":1}},{"m":[0.564925,-0.825142,-0.825142,-0.564925,0.27134,1.238748],"clip":[[0.36207,0.86207],[0,0.5],[0,0.75]],"shape":{"t":"l","a":[0.42262,0.494],"b":[0.44772,0.6281],"w":0.004,"o":1}},{"m":[0.564925,-0.825142,-0.825142,-0.564925,0.27134,1.238748],"clip":[[0.36207,0.86207],[0,0.5],[0,0.75]],"shape":{"t":"l","a":[0.44772,0.6281],"b":[0.25704,0.49755],"w":0.004,"o":1}},{"m":[0.564925,-0.825142,-0.825142,-0.564925,0.27134,1.238748],"clip":[[0.36207,0.86207],[0,0.5],[0,0.75]],"shape":{"t":"l","a":[0.25704,0.49755],"b":[0.36736,0.14112],"w":0.004,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.36207,0.13793],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"l","a":[0.25704,0.49755],"b":[0.36736,0.14112],"w":0.004,"o":1}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.36207,0.13793],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"c","c":[0.44,0.35268],"r":0.02,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.5,0],[0.63793,0.13793]],"shape":{"t":"c","c":[0.56,0.35268],"r":0.02,"f":"#222"}},{"m":[0,1,1,0,0.5,-0.5],"clip":[[1,0.25],[1,0],[0.5,0],[0.63793,0.13793]],"shape":{"t":"c","c":[0.5,0.04489],"r":0.0225,"f":"#222"}},{"m":[0,-1,-1,0,0.5,0.5],"clip":[[0.36207,0.13793],[0.5,0],[0,0],[0,0.25]],"shape":{"t":"c","c":[0.5,0.04489],"r":0.0225,"f":"#222"}}]}];
// Minimal QR code encoder (byte mode, versions 1-10, error correction L/M/Q/H).
// Written for the BQN paper wallet; returns a square boolean matrix.
'use strict';
(function (root) {
  // [ecc codewords per block, blocks] per version (1..10) for L, M, Q, H
  const ECC = {
    L: [[7, 1], [10, 1], [15, 1], [20, 1], [26, 1], [18, 2], [20, 2], [24, 2], [30, 2], [18, 4]],
    M: [[10, 1], [16, 1], [26, 1], [18, 2], [24, 2], [16, 4], [18, 4], [22, 4], [22, 5], [26, 5]],
    Q: [[13, 1], [22, 1], [18, 2], [26, 2], [18, 4], [24, 4], [18, 6], [22, 6], [20, 8], [24, 8]],
    H: [[17, 1], [28, 1], [22, 2], [16, 4], [22, 4], [28, 4], [26, 5], [26, 6], [24, 8], [28, 8]],
  };
  const FMT_BITS = { L: 1, M: 0, Q: 3, H: 2 };
  const ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

  function rawModules(ver) {
    let r = (16 * ver + 128) * ver + 64;
    if (ver >= 2) { const n = Math.floor(ver / 7) + 2; r -= (25 * n - 10) * n - 55; if (ver >= 7) r -= 36; }
    return r;
  }
  const dataCodewords = (ver, ecl) => Math.floor(rawModules(ver) / 8) - ECC[ecl][ver - 1][0] * ECC[ecl][ver - 1][1];

  // GF(256) Reed-Solomon
  function rsMul(x, y) { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z & 0xff; }
  function rsDivisor(deg) {
    const r = new Array(deg).fill(0); r[deg - 1] = 1; let root = 1;
    for (let i = 0; i < deg; i++) {
      for (let j = 0; j < r.length; j++) { r[j] = rsMul(r[j], root); if (j + 1 < r.length) r[j] ^= r[j + 1]; }
      root = rsMul(root, 0x02);
    }
    return r;
  }
  function rsRemainder(data, div) {
    const r = div.map(() => 0);
    for (const b of data) { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= rsMul(c, f); }); }
    return r;
  }

  function encode(text, ecl) {
    ecl = ecl || 'M';
    const bytes = Array.from(new TextEncoder().encode(text));
    let ver = 0;
    for (let v = 1; v <= 10; v++) {
      const cc = v <= 9 ? 8 : 16;
      if (4 + cc + bytes.length * 8 <= dataCodewords(v, ecl) * 8) { ver = v; break; }
    }
    if (!ver) throw new Error('QR: text too long');
    const bits = [];
    const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, ver <= 9 ? 8 : 16); for (const b of bytes) put(b, 8);
    const cap = dataCodewords(ver, ecl) * 8;
    put(0, Math.min(4, cap - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) put(pad, 8);
    const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));

    // blocks + ECC, interleave
    const [eccLen, nBlocks] = ECC[ecl][ver - 1];
    const raw = Math.floor(rawModules(ver) / 8);
    const nShort = nBlocks - raw % nBlocks, shortLen = Math.floor(raw / nBlocks);
    const div = rsDivisor(eccLen);
    const blocks = []; let k = 0;
    for (let i = 0; i < nBlocks; i++) {
      const dat = data.slice(k, k + shortLen - eccLen + (i < nShort ? 0 : 1)); k += dat.length;
      const ecc = rsRemainder(dat, div);
      if (i < nShort) dat.push(0);
      blocks.push(dat.concat(ecc));
    }
    const out = [];
    for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b, j) => { if (i !== shortLen - eccLen || j >= nShort) out.push(b[i]); });

    // matrix
    const size = ver * 4 + 17;
    const mod = [], fn = [];
    for (let i = 0; i < size; i++) { mod.push(new Array(size).fill(false)); fn.push(new Array(size).fill(false)); }
    const set = (x, y, d) => { mod[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const finder = (x, y) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < size && yy >= 0 && yy < size) set(xx, yy, d !== 2 && d !== 4); } };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    const al = ALIGN[ver - 1];
    for (let i = 0; i < al.length; i++) for (let j = 0; j < al.length; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(al[i] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    const drawFormat = (mask) => {
      const dataF = FMT_BITS[ecl] << 3 | mask;
      let rem = dataF; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const b = (dataF << 10 | rem) ^ 0x5412;
      const g = (i) => ((b >>> i) & 1) !== 0;
      for (let i = 0; i <= 5; i++) set(8, i, g(i));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, g(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, g(i));
      set(8, size - 8, true);
    };
    if (ver >= 7) {
      let rem = ver; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const b = ver << 12 | rem;
      for (let i = 0; i < 18; i++) { const bit = ((b >>> i) & 1) !== 0; const a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, bit); set(c, a, bit); }
    }
    drawFormat(0);
    // data placement
    let i = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, upward = ((right + 1) & 2) === 0, y = upward ? size - 1 - vert : vert;
        if (!fn[y][x] && i < out.length * 8) { mod[y][x] = ((out[i >>> 3] >>> (7 - (i & 7))) & 1) !== 0; i++; }
      }
    }
    const maskFn = [
      (x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0,
      (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const applyMask = (m) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && maskFn[m](x, y)) mod[y][x] = !mod[y][x]; };
    const penalty = () => {
      let p = 0;
      const runs = (get) => {
        for (let a = 0; a < size; a++) {
          let run = 1;
          for (let b = 1; b <= size; b++) {
            if (b < size && get(a, b) === get(a, b - 1)) run++;
            else { if (run >= 5) p += run - 2; run = 1; }
          }
          for (let b = 0; b + 10 < size + 1; b++) {
            const pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
            const ok1 = pat.every((v, t) => b + t < size && get(a, b + t) === !!v);
            const ok2 = pat.every((v, t) => b + t < size && get(a, b + t) === !!pat[10 - t]);
            if (ok1 || ok2) p += 40;
          }
        }
      };
      runs((a, b) => mod[a][b]); runs((a, b) => mod[b][a]);
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = mod[y][x]; if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) p += 3; }
      let dark = 0; for (const row of mod) for (const c of row) if (c) dark++;
      p += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
      return p;
    };
    let best = 0, bestP = Infinity;
    for (let m = 0; m < 8; m++) { applyMask(m); drawFormat(m); const p = penalty(); if (p < bestP) { bestP = p; best = m; } applyMask(m); }
    applyMask(best); drawFormat(best);
    return mod;
  }
  const api = { encode };
  if (typeof module !== 'undefined') module.exports = api; else root.BTQQR = api;
})(window);

// Bitcoin Qnics origami paper wallet. Runs offline from a single HTML file:
// the key is made here, printed, and never stored or sent anywhere.
'use strict';
(function () {
  const $ = (id) => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const hex = (b) => Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  const unhex = (s) => { const a = new Uint8Array(s.length / 2); for (let i = 0; i < a.length; i++) a[i] = parseInt(s.substr(i * 2, 2), 16); return a; };

  // --- ML-DSA-44 (WebAssembly, same build as the web wallet) ---------------
  let ml = null;
  async function loadWasm() {
    const bin = Uint8Array.from(atob(window.BTQ_WASM_B64), (c) => c.charCodeAt(0));
    const { instance } = await WebAssembly.instantiate(bin, {});
    ml = instance.exports;
  }
  function publicKey(seed) {
    const m = new Uint8Array(ml.memory.buffer);
    m.set(seed, ml.seed_ptr());
    if (ml.keypair() !== 0) throw new Error('Не удалось вычислить ключ');
    const pk = new Uint8Array(ml.memory.buffer).slice(ml.pk_ptr(), ml.pk_ptr() + 1312);
    new Uint8Array(ml.memory.buffer).fill(0, ml.seed_ptr(), ml.seed_ptr() + 32);
    return pk;
  }

  // --- address: witness v2, program = SHA256(pubkey), bech32m (BIP350) -------
  const CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
  function polymod(values) {
    const G = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
    let chk = 1;
    for (const v of values) { const b = chk >>> 25; chk = ((chk & 0x1ffffff) << 5) ^ v; for (let i = 0; i < 5; i++) if ((b >>> i) & 1) chk ^= G[i]; }
    return chk >>> 0;
  }
  const hrpExpand = (h) => [...[...h].map((c) => c.charCodeAt(0) >> 5), 0, ...[...h].map((c) => c.charCodeAt(0) & 31)];
  function convertBits(data, from, to) {
    let acc = 0, bits = 0; const out = [];
    for (const v of data) { acc = (acc << from) | v; bits += from; while (bits >= to) { bits -= to; out.push((acc >> bits) & ((1 << to) - 1)); } }
    if (bits) out.push((acc << (to - bits)) & ((1 << to) - 1));
    return out;
  }
  function segwitAddress(hrp, version, program) {
    const data = [version, ...convertBits(program, 8, 5)];
    const pm = polymod([...hrpExpand(hrp), ...data, 0, 0, 0, 0, 0, 0]) ^ 0x2bc830a3;
    const chk = []; for (let i = 0; i < 6; i++) chk.push((pm >>> (5 * (5 - i))) & 31);
    return hrp + '1' + [...data, ...chk].map((d) => CHARSET[d]).join('');
  }
  async function quantumAddress(hrp, pk) {
    const prog = new Uint8Array(await crypto.subtle.digest('SHA-256', pk));
    return segwitAddress({ bc: 'bqn', tq: 'tqn', bcrt: 'bqnrt' }[hrp] || hrp, 2, prog);  // own prefix for quantum addresses
  }

  // --- 24 words: the 32-byte key written with the BIP39 word list ----------
  // (the words ARE the key; they are not run through BIP39's PBKDF2)
  async function toWords(seed) {
    const cs = new Uint8Array(await crypto.subtle.digest('SHA-256', seed))[0];
    let bits = ''; for (const b of seed) bits += b.toString(2).padStart(8, '0');
    bits += cs.toString(2).padStart(8, '0');
    const w = []; for (let i = 0; i < 24; i++) w.push(window.BTQ_WORDS[parseInt(bits.slice(i * 11, i * 11 + 11), 2)]);
    return w;
  }
  async function fromWords(text) {
    const words = text.trim().toLowerCase().split(/\s+/);
    if (words.length !== 24) throw new Error('Нужно ровно 24 слова');
    let bits = '';
    for (const w of words) { const i = window.BTQ_WORDS.indexOf(w); if (i < 0) throw new Error('Неизвестное слово: ' + w); bits += i.toString(2).padStart(11, '0'); }
    const seed = new Uint8Array(32); for (let i = 0; i < 32; i++) seed[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
    const cs = new Uint8Array(await crypto.subtle.digest('SHA-256', seed))[0];
    if (cs !== parseInt(bits.slice(256), 2)) throw new Error('Ошибка в словах: не сходится контрольная сумма');
    return seed;
  }
  async function parseKey(text) {
    const t = text.trim().toLowerCase();
    const h = t.replace(/\s+/g, '');
    if (/^[0-9a-f]{64}$/.test(h)) return unhex(h);
    return fromWords(t);
  }

  // --- SVG helpers -----------------------------------------------------------
  function el(name, attrs, parent) {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const pts = (p) => p.map((v) => v[0] + ',' + v[1]).join(' ');
  function qrGroup(text, parent, attrs) {
    const m = window.BTQQR.encode(text, 'M'); const n = m.length, q = 2, N = n + 2 * q;
    const g = el('g', attrs, parent);
    el('rect', { x: 0, y: 0, width: 1, height: 1, fill: '#fff' }, g);
    let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x]) d += `M${(x + q) / N} ${(y + q) / N}h${1 / N}v${1 / N}h${-1 / N}z`;
    el('path', { d, fill: '#000', 'shape-rendering': 'crispEdges' }, g);
    return g;
  }

  // Page 1: the square to cut out and fold (side A, printed side).
  let clipN = 0;
  function sheetSVG(t, key, oneSheet) {
    const svg = el('svg', { viewBox: '0 0 210 297', width: '210mm', height: '297mm', class: 'page' });
    const g = el('g', { transform: 'translate(5 5) scale(200)' }, svg);
    const bw = $('color').value === 'bw';
    el('rect', { x: 0, y: 0, width: 1, height: 1, fill: bw ? '#fff' : t.color }, g);
    // face decorations (only on faces that end up on top of the front)
    for (const d of t.decor) {
      const id = 'clip' + (++clipN);
      const cp = el('clipPath', { id }, g); el('polygon', { points: pts(d.clip) }, cp);
      const outer = el('g', { 'clip-path': `url(#${id})` }, g);
      const inner = el('g', { transform: `matrix(${d.m.join(' ')})` }, outer);
      const s = d.shape;
      if (s.t === 'c') {
        // black-and-white: dark dots stay solid (eyes, nose), everything else is a contour
        const dark = /^#2/.test(s.f);
        if (!bw) el('circle', { cx: s.c[0], cy: s.c[1], r: s.r, fill: s.f }, inner);
        else if (dark) el('circle', { cx: s.c[0], cy: s.c[1], r: s.r, fill: '#000' }, inner);
        else el('circle', { cx: s.c[0], cy: s.c[1], r: s.r * 0.95, fill: 'none', stroke: '#000', 'stroke-width': 0.0025 }, inner);
      }
      // contour of the animal: a dotted line, so it is never mistaken for the cutting line
      else if (s.o) el('line', { x1: s.a[0], y1: s.a[1], x2: s.b[0], y2: s.b[1], stroke: '#222', 'stroke-width': s.w, 'stroke-linecap': 'round', 'stroke-dasharray': `0 ${+(s.w * 2).toFixed(4)}` }, inner);
      else el('line', { x1: s.a[0], y1: s.a[1], x2: s.b[0], y2: s.b[1], stroke: '#333', 'stroke-width': s.w, 'stroke-linecap': 'round' }, inner);
    }
    // receive address QR (outside of the figure)
    qrGroup(key.address.toUpperCase(), g, { transform: `matrix(${t.qr.m.join(' ')})` });
    // secret box (inside of the figure)
    const w = t.words;
    const box = el('g', { transform: `translate(${w.x} ${w.y})` }, g);
    el('rect', { x: 0, y: 0, width: w.w, height: w.h, rx: 0.01, fill: '#fff', stroke: '#c00', 'stroke-width': 0.002 }, box);
    const fs = Math.min(w.h / 13, w.w / 26);
    const txt = (x, y, s, size, extra) => { const e = el('text', Object.assign({ x, y, 'font-size': size, 'font-family': 'Arial, sans-serif', fill: '#111' }, extra || {}), box); e.textContent = s; return e; };
    txt(w.w / 2, fs * 1.4, 'СЕКРЕТ BQN · НИКОМУ НЕ ПОКАЗЫВАЙТЕ', fs * 0.85, { 'text-anchor': 'middle', 'font-weight': 'bold', fill: '#c00' });
    const qrSide = Math.min(w.h * 0.55, w.w * 0.3);
    const colW = (w.w - qrSide - fs * 1.5) / 3;
    key.words.forEach((word, i) => {
      const c = Math.floor(i / 8), r = i % 8;
      txt(fs * 0.6 + c * colW, fs * (3 + r * 1.25), (i + 1) + '. ' + word, fs, {});
    });
    const hx = hex(key.seed);
    txt(fs * 0.6, w.h - fs * 1.55, hx.slice(0, 32), fs * 0.72, { 'font-family': 'Consolas, monospace' });
    txt(fs * 0.6, w.h - fs * 0.6, hx.slice(32), fs * 0.72, { 'font-family': 'Consolas, monospace' });
    qrGroup(hx.toUpperCase(), box, { transform: `translate(${w.w - qrSide - fs * 0.6} ${fs * 2.2}) scale(${qrSide})` });
    // fold lines
    for (const c of t.creases) {
      el('line', { x1: c.a[0], y1: c.a[1], x2: c.b[0], y2: c.b[1], stroke: '#555', 'stroke-width': 0.0015,
        'stroke-dasharray': c.k === 'v' ? '0.012 0.008' : '0.012 0.005 0.002 0.005' }, g);
    }
    el('rect', { x: 0, y: 0, width: 1, height: 1, fill: 'none', stroke: '#000', 'stroke-width': 0.0012 }, g);
    // footer
    const f = el('g', { transform: 'translate(5 212)' }, svg);
    const ft = (x, y, s, size, extra) => { const e = el('text', Object.assign({ x, y, 'font-size': size, 'font-family': 'Arial, sans-serif', fill: '#222' }, extra || {}), f); e.textContent = s; return e; };
    if (oneSheet) {
      ft(0, 4.5, 'BQN оригами-кошелёк «' + t.name + '» · печать 100 %, отрезок = 50 мм:', 3.4, { 'font-weight': 'bold' });
      el('line', { x1: 140, y1: 3.4, x2: 190, y2: 3.4, stroke: '#000', 'stroke-width': 0.5 }, f);
      ft(0, 9.5, 'Вырежьте квадрат и сложите по схеме. Пунктир = «долина» (к себе), штрих-точка = «гора» (от себя). Секрет внутри, QR снаружи.', 2.8);
      const n = t.steps.length + 1, cols = Math.ceil(n / 2), cw = 200 / cols;
      drawFrames(f, t, 0, 12, cols, cw, 36, Math.min(cw - 5, 27), 2.1);
      ft(0, 85.5, 'Кто прочитает 24 слова внутри, тот распоряжается монетами. Храните сухо, сделайте вторую копию слов.', 2.6, { fill: '#c00' });
    } else {
      ft(0, 6, 'Bitcoin Qnics · оригами-кошелёк «' + t.name + '»', 6, { 'font-weight': 'bold' });
      ft(0, 15, '1. Печатайте в масштабе 100 % (без «по размеру страницы»). Отрезок ниже должен быть ровно 50 мм.', 3.6);
      el('line', { x1: 0, y1: 19, x2: 50, y2: 19, stroke: '#000', 'stroke-width': 0.6 }, f);
      ft(0, 27, '2. Вырежьте квадрат по сплошной линии. Это лист со стороной 200 мм.', 3.6);
      el('line', { x1: 0, y1: 33, x2: 18, y2: 33, stroke: '#555', 'stroke-width': 0.4, 'stroke-dasharray': '2.4 1.6' }, f);
      ft(21, 34.2, 'сгиб «долиной» (складка внутрь, к вам)', 3.4);
      el('line', { x1: 100, y1: 33, x2: 118, y2: 33, stroke: '#555', 'stroke-width': 0.4, 'stroke-dasharray': '2.4 1 0.4 1' }, f);
      ft(121, 34.2, 'сгиб «горой» (складка от вас)', 3.4);
      ft(0, 43, '3. Сложите по схеме на втором листе. Секретные слова окажутся внутри, QR-код адреса снаружи.', 3.6);
      ft(0, 52, '4. Перед тем как дарить: отправьте BQN на адрес с QR-кода и проверьте баланс.', 3.6);
      ft(0, 61, 'Кто развернёт фигурку и прочитает 24 слова, тот распоряжается монетами. Храните сухо, сделайте вторую копию слов.', 3.4, { fill: '#c00' });
      ft(0, 75, 'Сделано в кошельке Bitcoin Qnics · ключ создан на этом компьютере и никуда не отправлялся', 3, { fill: '#777' });
      ft(0, 80, 'NICS AI ECOSYSTEM powered by AI Byte Consult Ltd', 3, { fill: '#777' });
    }
    return svg;
  }

  // thin diagonal lines marking the printed side in black-and-white diagrams
  function hatch(svg) {
    const root = svg.ownerSVGElement || svg;
    let p = root.querySelector('#hatch');
    if (!p) {
      const defs = el('defs', {}, null); root.insertBefore(defs, root.firstChild);
      p = el('pattern', { id: 'hatch', width: 1.6, height: 1.6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      el('line', { x1: 0, y1: 0, x2: 0, y2: 1.6, stroke: '#999', 'stroke-width': 0.25 }, p);
    }
    return 'url(#hatch)';
  }

  // Folding diagrams: the state before each fold with the fold line, then the result.
  function drawFrames(svg, t, x0, y0, cols, cw, ch, box, fsz) {
    const frames = [];
    t.steps.forEach((s, i) => {
      if (s.line) frames.push({ state: t.steps[i - 1] || null, line: s.line, dir: s.dir, label: s.label });
      else frames.push({ state: s, label: s.label });
    });
    frames.push({ state: t.steps[t.steps.length - 1], label: 'Готово! QR-код на спинке.' });
    const maxc = Math.floor(cw / (fsz * 0.52));
    frames.forEach((fr, i) => {
      const cx = x0 + (i % cols) * cw, cy = y0 + Math.floor(i / cols) * ch;
      const g = el('g', { transform: `translate(${cx} ${cy})` }, svg);
      const text = (i + 1) + '. ' + fr.label;
      const lab = el('text', { x: 0, y: fsz * 1.2, 'font-size': fsz, 'font-family': 'Arial, sans-serif', fill: '#222' }, g);
      if (text.length > maxc) {
        const cut = text.lastIndexOf(' ', maxc);
        lab.textContent = text.slice(0, cut);
        const l2 = el('text', { x: fsz, y: fsz * 2.45, 'font-size': fsz, 'font-family': 'Arial, sans-serif', fill: '#222' }, g);
        l2.textContent = text.slice(cut + 1);
      } else lab.textContent = text;
      const top = fsz * 3;
      const polys = fr.state ? fr.state.polys : [{ p: [[0, 0], [1, 0], [1, 1], [0, 1]], a: true }];
      let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
      for (const p of polys) for (const v of p.p) { bx0 = Math.min(bx0, v[0]); by0 = Math.min(by0, v[1]); bx1 = Math.max(bx1, v[0]); by1 = Math.max(by1, v[1]); }
      const sc = box / Math.max(bx1 - bx0, by1 - by0, 0.3);
      const ox = 2 + (box - (bx1 - bx0) * sc) / 2, oy = top + (box - (by1 - by0) * sc) / 2;
      const P = (v) => [(ox + (v[0] - bx0) * sc).toFixed(2), (oy + (by1 - v[1]) * sc).toFixed(2)];
      const sw = box / 160;
      const fillA = $('color').value === 'bw' ? hatch(svg) : t.color;
      for (const p of polys) el('polygon', { points: p.p.map((v) => P(v).join(',')).join(' '), fill: p.a ? fillA : '#fff', stroke: '#333', 'stroke-width': sw, 'stroke-linejoin': 'round' }, g);
      if (fr.line) {
        const [a, b] = fr.line; const d = [b[0] - a[0], b[1] - a[1]];
        const A = P([a[0] - d[0] * 5, a[1] - d[1] * 5]), B = P([a[0] + d[0] * 6, a[1] + d[1] * 6]);
        const cid = 'fc' + (++clipN); const cp = el('clipPath', { id: cid }, g); el('rect', { x: 0, y: top - 1, width: box + 4, height: box + 2 }, cp);
        const u = box / 16;
        el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: '#d00', 'stroke-width': sw * 1.8, 'clip-path': `url(#${cid})`,
          'stroke-dasharray': fr.dir === 'mountain' ? `${u} ${u * 0.4} ${u * 0.15} ${u * 0.4}` : `${u} ${u * 0.65}` }, g);
      }
    });
    return frames;
  }

  // Page 2: folding steps (no secrets), plus the public address.
  function stepsSVG(t, key) {
    const svg = el('svg', { viewBox: '0 0 210 297', width: '210mm', height: '297mm', class: 'page' });
    const head = (x, y, s, size, extra) => { const e = el('text', Object.assign({ x, y, 'font-size': size, 'font-family': 'Arial, sans-serif', fill: '#222' }, extra || {}), svg); e.textContent = s; return e; };
    head(10, 14, 'Как сложить: «' + t.name + '»', 7, { 'font-weight': 'bold' });
    const frames = drawFrames(svg, t, 10, 22, 4, 47.5, 56, 40, 3.1);
    const cols = 4, ch = 56, y0 = 22;
    const yA = y0 + Math.ceil(frames.length / cols) * ch + 4;
    head(10, yA, 'Адрес кошелька (для получения BQN):', 4, { 'font-weight': 'bold' });
    head(10, yA + 7, key.address, 3.6, { 'font-family': 'Consolas, monospace' });
    head(10, yA + 15, 'Красная линия на схеме: пунктир = «долина», штрих-точка = «гора». Цветная сторона = напечатанная.', 3.2, { fill: '#555' });
    return svg;
  }

  // --- page logic ------------------------------------------------------------
  let current = null; // { seed, words, address }
  let model = null;

  function thumbs() {
    const box = $('animals'); box.textContent = '';
    for (const t of window.BTQ_ORIGAMI) {
      const b = document.createElement('button'); b.className = 'animal'; b.type = 'button';
      const s = el('svg', { viewBox: '0 0 100 100', width: 64, height: 64 }, null);
      const last = t.steps[t.steps.length - 1].polys;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const p of last) for (const v of p.p) { x0 = Math.min(x0, v[0]); y0 = Math.min(y0, v[1]); x1 = Math.max(x1, v[0]); y1 = Math.max(y1, v[1]); }
      const sc = 90 / Math.max(x1 - x0, y1 - y0);
      for (const p of last) el('polygon', { points: p.p.map((v) => (5 + (v[0] - x0) * sc + (90 - (x1 - x0) * sc) / 2) + ',' + (5 + (y1 - v[1]) * sc)).join(' '), fill: p.a ? t.color : '#fff', stroke: '#333', 'stroke-width': 1 }, s);
      b.appendChild(s);
      const l = document.createElement('span'); l.textContent = t.name; b.appendChild(l);
      b.onclick = () => { model = t; document.querySelectorAll('.animal').forEach((x) => x.classList.toggle('on', x === b)); render(); };
      box.appendChild(b);
    }
  }

  async function makeKey(seed) {
    const hrp = $('net').value;
    const pk = publicKey(seed);
    return { seed, words: await toWords(seed), address: await quantumAddress(hrp, pk) };
  }

  function render() {
    const out = $('pages'); out.textContent = '';
    $('print').disabled = !(current && model);
    if (current) $('addr').textContent = current.address;
    if (!current || !model) return;
    const one = $('sheets').value === '1';
    out.appendChild(sheetSVG(model, current, one));
    if (!one) out.appendChild(stepsSVG(model, current));
    $('print').textContent = one ? 'Печать (1 лист)' : 'Печать (2 листа)';
    $('addr').textContent = current.address;
  }

  $('newKey').onclick = async () => {
    current = await makeKey(crypto.getRandomValues(new Uint8Array(32)));
    $('keyInfo').textContent = 'Создан новый ключ. Он есть только на этой странице: после печати закройте её.';
    render();
  };
  $('useKey').onclick = async () => {
    try { current = await makeKey(await parseKey($('keyText').value)); $('keyText').value = ''; $('keyInfo').textContent = 'Ключ принят.'; render(); }
    catch (e) { $('keyInfo').textContent = e.message; }
  };
  $('net').onchange = async () => { if (current) { current = await makeKey(current.seed); render(); } };
  $('print').onclick = () => window.print();
  $('sheets').onchange = render;
  $('color').onchange = render;
  window.addEventListener('afterprint', () => { $('keyInfo').textContent = 'Напечатано. Закройте страницу, чтобы ключ исчез из памяти.'; });

  // exported for tests
  window.BTQPaper = { toWords, fromWords, quantumAddress, segwitAddress, publicKey: (s) => publicKey(s), makeKey, setModel: (i) => { model = window.BTQ_ORIGAMI[i]; render(); }, setSheets: (n) => { $('sheets').value = String(n); render(); }, setColor: (c) => { $('color').value = c; render(); }, setKey: async (h) => { current = await makeKey(unhex(h)); render(); } };

  // Opened from the web wallet ("Напечатать оригами-кошелёк"): the wallet hands over its
  // own key once, in memory; nothing is stored or sent.
  async function preset() {
    const d = window.BTQ_PRESET; window.BTQ_PRESET = null;
    if (!d || !/^[0-9a-f]{64}$/.test(d.key || '')) return;
    const net = $('net');
    if (![...net.options].some((o) => o.value === d.hrp)) { const o = document.createElement('option'); o.value = d.hrp; o.textContent = d.hrp; net.appendChild(o); }
    net.value = d.hrp; net.disabled = true;
    current = await makeKey(unhex(d.key)); d.key = '';
    $('newKey').parentElement.style.display = 'none';
    $('keyText').style.display = 'none'; $('useKey').style.display = 'none';
    $('keyText').previousElementSibling.style.display = 'none';
    $('keyInfo').textContent = 'Это ключ вашего кошелька. После печати закройте эту вкладку, чтобы ключ исчез из памяти.';
    render();
  }

  loadWasm().then(async () => { thumbs(); await preset(); $('status').textContent = ''; }).catch((e) => { $('status').textContent = 'Ошибка: ' + e.message; });
})();

  }
  // PAPER-EMBED-END

  function forgetWallet() {
    if (!confirm(L('Удалить кошелёк с этого устройства? Без записанных 24 слов монеты будут потеряны.'))) return;
    if (prompt(L('Напишите УДАЛИТЬ для подтверждения')) !== L('УДАЛИТЬ')) return;
    localStorage.removeItem(storeKey()); localStorage.removeItem(vaultKey());
    location.reload();
  }
  $('forget').onclick = forgetWallet;
  $('unlockForget').onclick = forgetWallet;
  // ---- Moving BQN from old Bitcoin addresses (secp256k1 in WebAssembly) ----
  const sha256 = async (b) => new Uint8Array(await crypto.subtle.digest('SHA-256', b));
  const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
  async function hmac512(key, data) {
    const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
    return new Uint8Array(await crypto.subtle.sign('HMAC', k, data));
  }
  const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  async function b58check(s) {
    let n = 0n;
    for (const c of s) { const i = B58.indexOf(c); if (i < 0) return null; n = n * 58n + BigInt(i); }
    let h = n.toString(16); if (h.length % 2) h = '0' + h;
    const raw = cat(new Uint8Array(s.length - s.replace(/^1+/, '').length), h === '00' ? new Uint8Array(0) : unhex(h));
    if (raw.length < 5) return null;
    const body = raw.slice(0, -4), chk = (await sha256(await sha256(body))).slice(0, 4);
    if (chk.some((x, i) => x !== raw[raw.length - 4 + i])) throw new Error(L('Ключ WIF повреждён: не сходится контрольная сумма'));
    return body;
  }
  function secpSet(ptr, bytes) { mem().set(bytes, ptr); }
  function secpOut() { return mem().slice(ml.secp_out_ptr(), ml.secp_out_ptr() + ml.secp_out_len()); }
  function pubOf(priv, compressed) {
    secpSet(ml.secp_key_ptr(), priv);
    const ok = ml.secp_pubkey(compressed ? 1 : 0);
    const out = secpOut(); ml.secp_wipe();
    if (!ok) throw new Error('secp256k1');
    return out;
  }
  async function bip32Child(k, c, index) {
    const hard = index >= 0x80000000;
    const ser = new Uint8Array([index >>> 24, (index >>> 16) & 255, (index >>> 8) & 255, index & 255]);
    const data = hard ? cat(new Uint8Array([0]), k, ser) : cat(pubOf(k, true), ser);
    const I = await hmac512(c, data);
    secpSet(ml.secp_key_ptr(), k); secpSet(ml.secp_msg_ptr(), I.slice(0, 32));
    if (!ml.secp_tweak_add()) throw new Error('BIP32');
    const child = mem().slice(ml.secp_key_ptr(), ml.secp_key_ptr() + 32); ml.secp_wipe();
    return [child, I.slice(32)];
  }
  // Keys to look at: [{priv, compressed, types}] from a WIF key or a BIP39 seed phrase.
  async function legacyKeys(text, pass) {
    const t = text.trim();
    const test = info.chain !== 'main';
    if (/^[1-9A-HJ-NP-Za-km-z]{50,53}$/.test(t)) {
      const b = await b58check(t);
      if (!b || (b[0] !== 0x80 && b[0] !== 0xef)) throw new Error(L('Не похоже ни на ключ WIF, ни на сид-фразу из 12–24 слов'));
      if ((b[0] === 0xef) !== test) throw new Error(L('Это ключ другой сети'));
      const compressed = b.length === 34 && b[33] === 1;
      if (b.length !== 33 && !compressed) throw new Error(L('Не похоже ни на ключ WIF, ни на сид-фразу из 12–24 слов'));
      return [{ priv: b.slice(1, 33), compressed, types: compressed ? ['p2pkh', 'p2wpkh', 'p2sh-p2wpkh', 'p2tr'] : ['p2pkh'] }];
    }
    const words = t.normalize('NFKD').toLowerCase().split(/\s+/);
    if (![12, 15, 18, 21, 24].includes(words.length)) throw new Error(L('Не похоже ни на ключ WIF, ни на сид-фразу из 12–24 слов'));
    let bits = '';
    for (const w of words) { const i = WORDS.indexOf(w); if (i < 0) throw new Error(L('Неизвестное слово: ') + w); bits += i.toString(2).padStart(11, '0'); }
    const ent = bits.length * 32 / 33, entropy = new Uint8Array(ent / 8);
    for (let i = 0; i < entropy.length; i++) entropy[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
    const cs = (await sha256(entropy))[0].toString(2).padStart(8, '0').slice(0, bits.length - ent);
    if (cs !== bits.slice(ent)) throw new Error(L('В сид-фразе ошибка: не сходится контрольная сумма'));
    const pw = await crypto.subtle.importKey('raw', new TextEncoder().encode(words.join(' ')), 'PBKDF2', false, ['deriveBits']);
    const seed = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-512', iterations: 2048,
      salt: new TextEncoder().encode('mnemonic' + (pass || '').normalize('NFKD')) }, pw, 512));
    const I = await hmac512(new TextEncoder().encode('Bitcoin seed'), seed);
    const H = 0x80000000, coin = test ? 1 : 0, GAP = 20, keys = [];
    for (const [purpose, type] of [[44, 'p2pkh'], [49, 'p2sh-p2wpkh'], [84, 'p2wpkh'], [86, 'p2tr']]) {
      let [k, c] = [I.slice(0, 32), I.slice(32)];
      for (const i of [purpose + H, coin + H, 0 + H]) [k, c] = await bip32Child(k, c, i);
      for (const chain of [0, 1]) {
        const [ck, cc] = await bip32Child(k, c, chain);
        for (let i = 0; i < GAP; i++) keys.push({ priv: (await bip32Child(ck, cc, i))[0], compressed: true, types: [type] });
      }
    }
    return keys;
  }
  let legacy = null;  // {inputs, keys by address, prep}
  function legacyReset() {
    if (legacy) for (const k of legacy.keys.values()) k.priv.fill(0);
    legacy = null; show('legacyConfirm', false);
  }
  $('legacyScan').onclick = async () => {
    legacyReset(); msg('legacyMsg', ''); msg('legacyResult', L('Вычисляю ключи…'));
    $('legacyScan').disabled = true;
    try {
      const list = await legacyKeys($('legacyKey').value, $('legacyPass').value);
      const pubs = list.map((k) => hex(pubOf(k.priv, k.compressed)));
      const a = await api('legacy/addresses', { pubkeys: pubs });
      const keys = new Map();
      list.forEach((k, i) => { for (const t of k.types) { const ad = a.addresses[i][t]; if (ad) keys.set(ad, { priv: k.priv, pubkey: pubs[i], type: t, taptweak: a.addresses[i].taptweak }); } });
      msg('legacyResult', L('Ищу монеты по всем адресам, это занимает около 2 минут…'));
      const scan = await api('legacy/scan', { addresses: [...keys.keys()] });
      const mature = scan.coins.filter((c) => c.mature);
      if (!scan.coins.length) { msg('legacyResult', L('На этих адресах BQN не найдено.')); for (const k of keys.values()) k.priv.fill(0); return; }
      const nAddr = new Set(scan.coins.map((c) => c.address)).size;
      let text = L('Найдено: ') + scan.spendable + L(' BQN на ') + nAddr + L(' адресах');
      if (scan.immature_sats > 0) text += '\n' + L('Ещё не созрело (награды майнинга): ') + scan.immature + ' BQN';
      const inputs = mature.map((c) => ({ txid: c.txid, vout: c.vout, pubkey: keys.get(c.address).pubkey, type: keys.get(c.address).type, address: c.address }));
      legacy = { keys, inputs };
      if (inputs.length) {
        const prep = await api('legacy/prepare', { to: address, inputs: inputs.map(({ address: _, ...x }) => x) });
        legacy.prep = prep;
        text += '\n\n' + L('Перенос: ') + prep.amount + L(' BQN, комиссия ') + prep.fee + ' BQN\n→ ' + shownAddress;
        show('legacyConfirm', true);
      }
      msg('legacyResult', text);
    } catch (e) { legacyReset(); msg('legacyResult', ''); msg('legacyMsg', e.message, 'bad'); }
    $('legacyScan').disabled = false;
  };
  $('legacyCancel').onclick = () => { legacyReset(); msg('legacyResult', ''); };
  $('legacyMove').onclick = async () => {
    if (!legacy || !legacy.prep) return;
    $('legacyMove').disabled = true;
    try {
      const sigs = legacy.prep.sighashes.map((h, i) => {
        const k = legacy.keys.get(legacy.inputs[i].address);
        secpSet(ml.secp_key_ptr(), k.priv); secpSet(ml.secp_msg_ptr(), unhex(h.sighash));
        let ok;
        if (h.scheme === 'schnorr') {
          secpSet(ml.secp_out_ptr(), unhex(k.taptweak)); secpSet(ml.secp_aux_ptr(), crypto.getRandomValues(new Uint8Array(32)));
          ok = ml.secp_schnorr_sign_tweaked();
        } else ok = ml.secp_ecdsa_sign();
        const sig = secpOut(); ml.secp_wipe();
        if (!ok) throw new Error(L('Подпись не удалась'));
        return hex(sig) + h.hashtype.toString(16).padStart(2, '0');
      });
      const r = await api('legacy/send', { tx: legacy.prep.tx, inputs: legacy.inputs.map(({ address: _, ...x }) => x), signatures: sigs });
      legacyReset(); $('legacyKey').value = ''; $('legacyPass').value = ''; msg('legacyResult', '');
      msg('legacyMsg', L('Перенесено. Номер перевода:\n') + r.txid, 'ok');
      await refresh();
    } catch (e) { msg('legacyMsg', e.message, 'bad'); }
    $('legacyMove').disabled = false;
  };

  setInterval(() => { if (address && document.visibilityState === 'visible') refresh(); }, 30000);
  start();
})();
