const BLOCKED_FAKE_PHONES = new Set([
  '9876543210',
  '9876543211',
  '9876501234',
  '9123456789',
  '8765432109',
  '7654321098',
  '6543210987',
  '6789012345',
  '7890123456',
  '8901234567',
  '9988776655',
  '8877665544',
  '7766554433',
  '6655443322',
  '9000000000',
  '8000000000',
  '7000000000',
  '6000000000',
]);

const BLOCKED_FAKE_PINCODES = new Set([
  '111111',
  '222222',
  '333333',
  '444444',
  '555555',
  '666666',
  '777777',
  '888888',
  '123456',
  '654321',
]);

const DUMMY_NAME_WORDS = new Set([
  'test',
  'testing',
  'fake',
  'demo',
  'dummy',
  'asdf',
  'qwerty',
  'xyz',
  'abc',
  'admin',
  'null',
  'undefined',
  'none',
  'na',
  'unknown',
]);

const BLOCKED_FAKE_UTRS = new Set([
  '000000000000',
  '111111111111',
  '222222222222',
  '333333333333',
  '444444444444',
  '555555555555',
  '666666666666',
  '777777777777',
  '888888888888',
  '999999999999',
  '123456789012',
  '012345678901',
  '987654321098',
  '987654321012',
]);

export function extractIndianMobileDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return '';
  return digits.slice(-10);
}

/**
 * Validates Indian mobile numbers while blocking dummy sequences (e.g. 9999999999, 9876543210).
 */
export function isValidIndianMobile(phone: string): boolean {
  const last10 = extractIndianMobileDigits(phone);
  if (!/^[6-9]\d{9}$/.test(last10)) return false;
  if (BLOCKED_FAKE_PHONES.has(last10)) return false;
  if (new Set(last10).size <= 2) return false;
  return true;
}

export function isValidIndianPincode(pincode: string): boolean {
  const clean = pincode.trim();
  if (!/^[1-8]\d{5}$/.test(clean)) return false;
  if (BLOCKED_FAKE_PINCODES.has(clean)) return false;
  return true;
}

export function isValidPersonName(name: string): boolean {
  const clean = name.trim().replace(/\s+/g, ' ');
  if (clean.length < 2 || clean.length > 80) return false;
  const letters = clean.match(/\p{L}/gu) ?? [];
  if (letters.length < 2) return false;
  if (/(.)\1{4,}/iu.test(clean)) return false;
  const normalized = clean.toLowerCase();
  if (DUMMY_NAME_WORDS.has(normalized)) return false;
  return true;
}

export function isValidAddressText(address: string): boolean {
  const clean = address.trim().replace(/\s+/g, ' ');
  if (clean.length < 8 || clean.length > 240) return false;
  const letters = clean.match(/\p{L}/gu) ?? [];
  if (letters.length < 4) return false;
  if (/(.)\1{5,}/iu.test(clean)) return false;
  const normalized = clean.toLowerCase();
  if (DUMMY_NAME_WORDS.has(normalized)) return false;
  return true;
}

export interface UtrValidationResult {
  valid: boolean;
  normalized: string | null;
  reason?: string;
}

/**
 * Validates optional UPI UTR / Transaction Reference input.
 * Empty input stays allowed for pay-then-screenshot WhatsApp flow; non-empty input must look like a genuine NPCI UTR / app Txn ID.
 */
export function validateUpiUtrInput(raw: unknown): UtrValidationResult {
  if (typeof raw !== 'string') return { valid: true, normalized: null };
  const cleaned = raw.trim().replace(/[\s-]+/g, '').toUpperCase();
  if (!cleaned) return { valid: true, normalized: null };

  if (!/^[A-Z0-9]{10,24}$/.test(cleaned)) {
    return {
      valid: false,
      normalized: cleaned,
      reason: 'UPI UTR must be a valid 12-digit UTR number (or app Transaction ID without spaces/symbols).',
    };
  }

  const isNumericOnly = /^\d+$/.test(cleaned);
  if (isNumericOnly) {
    if (cleaned.length !== 12) {
      return {
        valid: false,
        normalized: cleaned,
        reason: 'Standard UPI UTR numbers are exactly 12 digits (e.g. 432198765432).',
      };
    }
    if (BLOCKED_FAKE_UTRS.has(cleaned) || new Set(cleaned).size <= 2) {
      return {
        valid: false,
        normalized: cleaned,
        reason: 'Please enter the genuine 12-digit UPI UTR from PhonePe, GPay, or Paytm.',
      };
    }
    return { valid: true, normalized: cleaned };
  }

  const digitCount = (cleaned.match(/\d/g) ?? []).length;
  if (digitCount < 8 || /(.)\1{5,}/.test(cleaned)) {
    return {
      valid: false,
      normalized: cleaned,
      reason: 'Please enter a genuine 12-digit UPI UTR or valid app Transaction ID.',
    };
  }

  return { valid: true, normalized: cleaned };
}
