/**
 * ReviewRemoval form endpoint.
 * Sheet columns, in order:
 * Timestamp | Selected Plan | Full Name | Business Name | Email | Phone |
 * Preferred Contact | Contact Detail | Profile URL | Review Count |
 * Review Links | Reason | Traffic Source
 *
 * Maintain this file as Code.gs in the existing separate ReviewRemoval project.
 * Script Properties: SPREADSHEET_ID, SHEET_NAME, NOTIFICATION_EMAIL,
 * TURNSTILE_SECRET, TURNSTILE_HOSTNAMES.
 * Turnstile verification is enabled. Existing Script Properties are retained.
 * See TURNSTILE-SETUP.md.
 * Do not paste into or update the existing ReviewsBoost/shared deployment.
 */
// Restoration, 2026-11-17. Publish the restored website check before deploying.
var TURNSTILE_PAUSED = false;

// BEGIN ACKNOWLEDGEMENT STORAGE
function submissionAcknowledgements(value) {
  var text = String(value == null ? '' : value);
  var record = /\[Submission acknowledgement\]\r?\nNotice:[^\r\n]*\r?\nTerms:[^\r\n]*\r?\nPolicy snapshot:[^\r\n]*\r?\nPrivacy:[^\r\n]*\r?\nLanguage:[^\r\n]*\r?\nMethod:[^\r\n]*\r?\nClient-device time:[^\r\n]*(?:\r?\nSubmission page:[^\r\n]*)?/g;
  return { text: text.replace(record, ''), records: text.match(record) || [] };
}

// Caller holds the script lock. Archive first; clear only the matching cell.
function archiveAcknowledgementRow(spreadsheet, leadSheet, rowNumber, brand, expectedReason) {
  try {
    if (['ReviewRemoval', 'ReviewsBoost'].indexOf(brand) === -1) throw new Error('Unknown acknowledgement brand.');
    var cell = leadSheet.getRange(rowNumber, 12);
    var originalValue = cell.getValue();
    var original = String(originalValue == null ? '' : originalValue);
    if (expectedReason !== undefined && original !== expectedReason) return false;
    var parts = submissionAcknowledgements(original);
    if (!parts.records.length) return true;
    var record = parts.records.join('\n\n');
    var auditName = brand + ' Acknowledgements';
    if (leadSheet.getName() === auditName) throw new Error('The audit tab must differ from the leads tab.');
    var headers = ['Audit ID', 'Archived at', 'Lead sheet', 'Lead row', 'Request reference', 'Acknowledgement'];
    var audit = spreadsheet.getSheetByName(auditName);
    if (!audit) {
      audit = spreadsheet.insertSheet(auditName);
      audit.appendRow(headers);
      audit.hideSheet();
    } else {
      var actual = audit.getRange(1, 1, 1, headers.length).getValues()[0];
      if (headers.some(function (header, index) { return actual[index] !== header; })) {
        throw new Error('The existing audit tab has unexpected headers.');
      }
    }
    // Stable for an unchanged row, so retries cannot duplicate an archived record.
    var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,
      brand + '\n' + leadSheet.getSheetId() + '\n' + rowNumber + '\n' + record, Utilities.Charset.UTF_8);
    var id = 'ACK-' + digest.map(function (byte) { return ('0' + ((byte + 256) % 256).toString(16)).slice(-2); }).join('');
    var last = audit.getLastRow(), previous = null;
    if (last > 1) previous = audit.getRange(2, 1, last - 1, 1).createTextFinder(id)
      .matchCase(true).matchEntireCell(true).useRegularExpression(false).findNext();
    if (previous) {
      if (String(audit.getRange(previous.getRow(), 6).getValue()) !== record) throw new Error('The audit record does not match.');
    } else {
      var reference = original.match(/Request reference:\s*((?:RB|RR)-[a-z0-9-]{10,60})\s*$/i);
      audit.appendRow([id, new Date(), leadSheet.getName(), rowNumber, reference ? reference[1] : '', record].map(function (value) {
        return typeof value === 'string' && /^[=+\-@]/.test(value) ? "'" + value : value;
      }));
      SpreadsheetApp.flush();
    }
    // Do not overwrite notes that changed while the archive was being written.
    var currentValue = cell.getValue();
    if (String(currentValue == null ? '' : currentValue) !== original) return false;
    var cleaned = parts.text.trim();
    cell.setValue(/^[=+\-@]/.test(cleaned) ? "'" + cleaned : cleaned);
    SpreadsheetApp.flush();
    return true;
  } catch (_) {
    // Keep the saved lead and original acknowledgement intact on archive failure.
    console.error('Acknowledgement cleanup incomplete; check the lead and acknowledgement tabs.');
    return false;
  }
}

// Owner-operated, bounded migration. No emails, tokens or form submissions.
function processExistingAcknowledgements(brand, dryRun) {
  var properties = PropertiesService.getScriptProperties();
  var id = (properties.getProperty('SPREADSHEET_ID') || '').trim();
  var name = properties.getProperty('SHEET_NAME') || '';
  if (!id || !name) throw new Error('Set this project\'s SPREADSHEET_ID and SHEET_NAME first.');
  var spreadsheet = SpreadsheetApp.openById(id), sheet = spreadsheet.getSheetByName(name);
  if (!sheet || sheet.getRange(1, 12).getValue() !== 'Reason') {
    throw new Error('The configured leads tab must have Reason in L1. No cells changed.');
  }
  var lock = null;
  if (!dryRun) { lock = LockService.getScriptLock(); lock.waitLock(10000); }
  try {
    var last = sheet.getLastRow(), values = last > 1 ? sheet.getRange(2, 12, last - 1, 1).getValues() : [];
    var matching = 0, cleaned = 0, failed = 0, attempted = 0;
    values.forEach(function (row, index) {
      if (!submissionAcknowledgements(row[0]).records.length) return;
      matching++;
      if (dryRun || attempted >= 50) return;
      attempted++;
      if (archiveAcknowledgementRow(spreadsheet, sheet, index + 2, brand)) cleaned++; else failed++;
    });
    var result = { dry_run: dryRun, scanned: values.length, matching: matching,
      cleaned: cleaned, failed: failed, remaining: matching - cleaned, batch_limit: 50 };
    console.log(JSON.stringify(result));
    return result;
  } finally { if (lock) lock.releaseLock(); }
}
// END ACKNOWLEDGEMENT STORAGE

function previewAcknowledgementCleanup() { return processExistingAcknowledgements('ReviewRemoval', true); }
function cleanExistingAcknowledgements() { return processExistingAcknowledgements('ReviewRemoval', false); }

function enquiryLinks(data) {
  var links = [];
  var webLink = /^(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})(?::\d{1,5})?(?:[/?#][^\s<>"']*)?$/i;
  var googleReviewLink = /^(?:https?:\/\/)?(?:(?:share\.google|maps\.app\.goo\.gl|g\.page|goo\.gl\/maps)\/|(?:(?:www\.)?google\.(?:ca|com|co\.uk)\/(?:maps|local\/reviews)|maps\.google\.(?:ca|com|co\.uk))(?:[/?#]|$))/i;
  function collect(value, fromComment) {
    String(value || '').split(/\r?\n/).forEach(function (line) {
      var wholeLine = line.trim().replace(/^<(.+)>$/, '$1');
      var standalone = webLink.test(wholeLine);
      var entries = standalone ? [wholeLine] : wholeLine.split(/\s+/);
      entries.forEach(function (entry) {
        var link = standalone ? entry : entry.replace(/^[('"<\[«]+/, '').replace(/[.,;:!?)'"\]>»]+$/, '');
        if (fromComment && !standalone && !googleReviewLink.test(link)) return;
        if (webLink.test(link) && links.indexOf(link) === -1) links.push(link);
      });
    });
  }
  collect(data.business_url, false);
  collect(data.review_links, false);
  collect(enquiryContext(data.reason), true);
  return links;
}

function enquiryContext(reason) {
  // The website prepends attribution to Reason and appends the acknowledgement.
  // Keep customer text separate from generated tracking and acknowledgement lines.
  var raw = String(reason || '').trim();
  var parts = submissionAcknowledgements(raw);
  var text = parts.text.trim();
  var reference = /(?:^|\r?\n)Request reference: RB-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
  if (parts.records.length && reference.test(raw)) text = text.replace(reference, '');
  return text.replace(/^\[Traffic Source: [^\r\n\]]+\](?:\r?\n\[Referring website: [^\r\n\]]+\])?(?:\r?\n|$)/, '').trim();
}

function doPost(e) {
  try {
    var data = (e && e.parameter) || {};
    // The pause is a server-side setting; submitted fields cannot change it.
    // When restored, verify and claim the token before accessing Sheets or mail.
    if (TURNSTILE_PAUSED !== true &&
        (!verifyTurnstile(data['cf-turnstile-response']) ||
         !claimVerifiedTurnstileToken(data['cf-turnstile-response']))) {
      return ContentService.createTextOutput(JSON.stringify({
        result: 'error',
        code: 'verification_failed',
        error: 'Security verification failed. Please complete the check and try again.'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    // Preserve required fields/basic formats without filtering suspicious text.
    var inputErrors = leadInputErrors(data, true);
    var invalidField = Object.keys(inputErrors)[0];
    if (invalidField) {
      return ContentService.createTextOutput(JSON.stringify({
        result: 'error', code: 'invalid_input', field: invalidField,
        error: inputErrors[invalidField]
      })).setMimeType(ContentService.MimeType.JSON);
    }
    // Standalone web apps do not have an active spreadsheet. Resolve this
    // project's destination explicitly, without touching the shared deployment.
    var storage = PropertiesService.getScriptProperties();
    var spreadsheetId = storage.getProperty('SPREADSHEET_ID');
    var sheetName = storage.getProperty('SHEET_NAME');
    if (!spreadsheetId || !sheetName) throw new Error('The form storage is not configured.');
    var spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    var sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) throw new Error('The configured submissions tab was not found.');
    var timestamp = new Date();

    var selectedPlan = data.selected_plan || 'N/A';
    var fullName = data.full_name || 'N/A';
    var businessName = data.business_name || 'N/A';
    var email = data.email_address || data.email || 'N/A';
    var phone = data.phone_number || data.phone || 'N/A';
    var contactMethod = data.contact_method || 'Email';
    var contactInfo = data.contact_detail || (email !== 'N/A' ? email : phone);
    var businessUrl = data.business_url || 'N/A';
    var reviewCount = data.review_count || data.reviews_to_remove || 'N/A';
    var reviewLinks = data.review_links || 'N/A';
    var reason = data.reason && data.reason.trim() ? data.reason.trim() : 'None Provided';
    var trafficSource = reviewRemovalTrafficSource(data.traffic_source);
    var suppliedRef = String(data.request_id || '').trim();
    var refPattern = /^RR-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
    var retryRef = refPattern.test(suppliedRef) ? 'RR-' + suppliedRef.slice(3).toLowerCase() : '';
    var crmReference = retryRef || (typeof queueCrmLead_ === 'function' ? 'RR-' + Utilities.getUuid() : '');
    var refLine = crmReference ? 'Request reference: ' + crmReference : '';
    if (refLine) {
      reason = reason.replace(/^Request reference: RR-[a-z0-9-]{10,60}[ \t]*\r?$/gim, '').trim() + '\n\n' + refLine;
    }

    // Prevent submitted text from being interpreted as a formula in Sheets.
    function sheetText(value) {
      var text = String(value);
      return /^[=+\-@]/.test(text) ? "'" + text : text;
    }

    var row = [
      timestamp,
      sheetText(selectedPlan),
      sheetText(fullName),
      sheetText(businessName),
      sheetText(email),
      sheetText(phone),
      sheetText(contactMethod),
      sheetText(contactInfo),
      sheetText(businessUrl),
      sheetText(reviewCount),
      sheetText(reviewLinks),
      sheetText(reason),
      trafficSource
    ];
    var hasAcknowledgement = submissionAcknowledgements(reason).records.length > 0;
    var crmRow;
    var acknowledgementArchived = true, writeLock = LockService.getScriptLock();
    writeLock.waitLock(5000);
    try {
      var lastRow = sheet.getLastRow();
      if (retryRef && lastRow > 1 && sheet.getRange(2, 12, lastRow - 1, 1).createTextFinder(refLine)
          .matchCase(true).useRegularExpression(false).findNext()) {
        return ContentService.createTextOutput(JSON.stringify({ result: 'success', request_id: retryRef }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      sheet.appendRow(row);
      if (typeof queueCrmLead_ === 'function') {
        try {
          SpreadsheetApp.flush();
          var savedRow = typeof savedCanadaCrmRow_ === 'function' ? savedCanadaCrmRow_(sheet, crmReference, timestamp) : sheet.getLastRow();
          queueCrmLead_(sheet, savedRow, 'reviewremoval', {
            requestRef: crmReference,
            name: fullName,
            businessName: businessName,
            email: email === 'N/A' ? contactInfo : email,
            phone: data.phone_number || data.phone || (/^(WhatsApp|Phone Call|SMS)$/i.test(contactMethod) ? contactInfo : ''),
            pricingPlan: data.selected_plan,
            businessProfile: data.business_url,
            reviewCount: data.review_count || data.reviews_to_remove || data.review_quantity,
            reviewLinks: data.review_links,
            context: enquiryContext(data.reason),
            source: trafficSource || 'ReviewRemoval website'
          }, timestamp);
          crmRow = savedRow;
        } catch (_) {
          console.error('ReviewRemoval lead saved; CRM delivery could not be queued.');
        }
      }
      if (hasAcknowledgement) {
        try {
          SpreadsheetApp.flush();
          acknowledgementArchived = archiveAcknowledgementRow(spreadsheet, sheet, sheet.getLastRow(), 'ReviewRemoval', reason);
        } catch (_) {
          acknowledgementArchived = false;
          console.error('Lead saved; acknowledgement cleanup pending.');
        }
      }
    } finally { if (writeLock) writeLock.releaseLock(); }

    if (crmRow && typeof forwardQueuedCrmLead_ === 'function') {
      try { forwardQueuedCrmLead_(sheet, crmRow, 'reviewremoval', crmReference); }
      catch (_) { console.error('ReviewRemoval lead saved; CRM delivery is pending.'); }
    }

    var ownerEmail = PropertiesService.getScriptProperties().getProperty('NOTIFICATION_EMAIL') ||
      Session.getEffectiveUser().getEmail();
    var notificationSent = false;
    if (ownerEmail) {
      try {
        var subject = 'ReviewRemoval enquiry – ' + businessName.replace(/[\r\n]+/g, ' ').trim().slice(0, 180);
        var links = enquiryLinks(data);
        var replyEmail = [data.email_address, data.email, data.contact_detail].map(function (value) { return String(value || '').trim(); }).find(Boolean);
        var count = [data.review_count, data.reviews_to_remove, data.review_quantity].map(function (value) { return String(value || '').trim(); }).find(Boolean);
        var lines = [
          'Website: ReviewRemoval.ca',
          'Name: ' + fullName.replace(/\s+/g, ' ').trim(),
          'Business: ' + businessName.replace(/\s+/g, ' ').trim(),
          'Email: ' + replyEmail,
          'Links: ' + (links.length ? links.join('\n') : 'Not provided'),
          'Reviews requested: ' + Number(count),
          'Paid: ' + enquiryPaidStatus(data, trafficSource)
        ];
        MailApp.sendEmail(ownerEmail, subject, lines.join('\n'));
        notificationSent = true;
      } catch (mailError) {
        console.error('Sheet row saved, but owner notification failed: ' + mailError);
      }
    }

    return ContentService.createTextOutput(JSON.stringify({
      result: 'success',
      request_id: crmReference || undefined,
      notification_sent: notificationSent,
      acknowledgement_archived: acknowledgementArchived
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      result: 'error',
      error: String(error)
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Install an owner-run time-driven trigger for this function after webhook setup.
function retryCrmLeadForwarding() {
  var properties = PropertiesService.getScriptProperties();
  var spreadsheetId = properties.getProperty('SPREADSHEET_ID');
  var sheetName = properties.getProperty('SHEET_NAME');
  if (!spreadsheetId || !sheetName) throw new Error('The form storage is not configured.');
  var sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(sheetName);
  if (!sheet) throw new Error('The configured submissions tab was not found.');
  return drainCrmLeads_(sheet, 'reviewremoval');
}

function checkCrmLeadDelivery() {
  return checkCrmLeadDeliveryForBrand_('reviewremoval');
}

// Client-detected attribution is a descriptive hint, not verified ad billing data.
// The dedicated Traffic Source column uses only these fixed labels.
var REVIEW_REMOVAL_TRAFFIC_LABELS = {
    paid_google: 'Paid - Google Ads', paid_chatgpt: 'Paid - ChatGPT Ads', paid_other: 'Paid - Other campaign',
    organic_google: 'Organic - Google', organic_bing: 'Organic - Bing',
    organic_other: 'Organic - Other search', referral: 'Referral / other'
};
function reviewRemovalTrafficSource(value) {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(REVIEW_REMOVAL_TRAFFIC_LABELS, value)
    ? REVIEW_REMOVAL_TRAFFIC_LABELS[value] : 'Direct / unknown';
}

function enquiryPaidStatus(data, source) {
  // Older forms only included these lines at the very start of Reason.
  var prefix = /^\[Traffic Source: ([^\]\r\n]{1,60})\](?:\r?\n\[Referring website: ([^\]\r\n]{1,254})\])?(?:\r?\n|$)/.exec(String(data.reason || ''));
  var knownPrefix = prefix && (prefix[1] === 'Direct / unknown' || Object.values(REVIEW_REMOVAL_TRAFFIC_LABELS).includes(prefix[1]));
  if (!data.traffic_source && knownPrefix) source = prefix[1];
  var host = data.referring_website;
  if (host == null && knownPrefix && source === prefix[1]) host = prefix[2];
  host = typeof host === 'string' ? host.trim().toLowerCase().replace(/\.$/, '') : '';
  var publicHost = host.length <= 253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(host) &&
    !/(?:^|\.)reviewremoval\.ca$|\.(?:local|internal|localhost|lan|home|localdomain|arpa|onion|intranet|test|example|invalid)$/.test(host);
  var status = 'Unknown';
  if (source.startsWith('Paid - ')) status = 'Yes (' + source.slice(7) + ')';
  else if (source.startsWith('Organic - ')) status = 'No (' + (source === 'Organic - Other search' ? 'Other organic search' : source.slice(10) + ' organic') + ')';
  else if (source === 'Referral / other') status = 'Unknown (Referral)';
  return status + (publicHost ? ' · ' + host : '');
}

function verifyTurnstile(token) {
  if (typeof token !== 'string' || !token.trim() || token.length > 2048) return false;
  try {
    var properties = PropertiesService.getScriptProperties();
    var secret = properties.getProperty('TURNSTILE_SECRET');
    var hostnames = (properties.getProperty('TURNSTILE_HOSTNAMES') || '')
      .split(',').map(function (hostname) { return hostname.trim(); }).filter(Boolean);
    // This is the production handler. Localhost and other brands are not allowed.
    var productionHosts = ['reviewremoval.ca', 'www.reviewremoval.ca'];
    if (!secret || !secret.trim() || !hostnames.length || hostnames.some(function (hostname) {
      return productionHosts.indexOf(hostname) === -1;
    })) return false;

    var response = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'post',
      contentType: 'application/x-www-form-urlencoded',
      payload: {secret: secret, response: token},
      muteHttpExceptions: true,
      followRedirects: false
      // Apps Script exposes no trustworthy client IP or per-request timeout option.
      // Do not accept a browser-supplied IP or forward lead data to Cloudflare.
    });
    if (response.getResponseCode() !== 200) return false;
    var result = JSON.parse(response.getContentText());
    return result && result.success === true && result.action === 'quote_request' &&
      hostnames.indexOf(result.hostname) !== -1;
  } catch (_) {
    // No token, secret, provider response or personal information in logs/errors.
    return false;
  }
}

// Additional application-level replay protection. Persist only a SHA-256 hash
// and expiry, never the raw token or form fields. Script properties are durable;
// a shared script lock makes the check-and-record atomic across web requests.
function claimVerifiedTurnstileToken(token) {
  var lock;
  var acquired = false;
  try {
    var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, token, Utilities.Charset.UTF_8);
    var hash = digest.map(function (byte) { return ('0' + ((byte + 256) % 256).toString(16)).slice(-2); }).join('');
    var marker = 'TURNSTILE_USED_' + hash;
    lock = LockService.getScriptLock();
    acquired = lock.tryLock(10000);
    if (!acquired) return false;
    var storage = PropertiesService.getScriptProperties();
    var now = Date.now();
    if (Number(storage.getProperty(marker)) > now) return false;
    var properties = storage.getProperties();
    Object.keys(properties).forEach(function (name) {
      if (/^TURNSTILE_USED_[a-f0-9]{64}$/.test(name) && !(Number(properties[name]) > now)) {
        storage.deleteProperty(name);
      }
    });
    // Six minutes exceeds Turnstile's five-minute token validity window.
    storage.setProperty(marker, String(now + 6 * 60 * 1000));
    return true;
  } catch (_) {
    // Refuse the submission if locking or persistence fails; never log tokens.
    return false;
  } finally {
    if (acquired) lock.releaseLock();
  }
}

/**
 * Run manually in the existing ReviewRemoval project's editor before deployment.
 * Reads configuration and headers; skips Cloudflare while Turnstile is paused.
 * Does not write a row, send an email, expose the secret or accept a lead.
 * This is a configuration check, not proof of a real-token success or replay test.
 */
function checkReviewRemovalSetup() {
  var properties = PropertiesService.getScriptProperties();
  var required = ['SPREADSHEET_ID', 'SHEET_NAME', 'NOTIFICATION_EMAIL'];
  if (TURNSTILE_PAUSED !== true) required = required.concat(['TURNSTILE_SECRET', 'TURNSTILE_HOSTNAMES']);
  required
    .forEach(function (name) {
      var value = properties.getProperty(name);
      if (!value || !value.trim()) throw new Error('Missing Script Property: ' + name);
    });
  if (TURNSTILE_PAUSED !== true) {
    var hostnames = properties.getProperty('TURNSTILE_HOSTNAMES').split(',')
      .map(function (hostname) { return hostname.trim(); }).filter(Boolean);
    if (!hostnames.length || hostnames.some(function (hostname) {
      return ['reviewremoval.ca', 'www.reviewremoval.ca'].indexOf(hostname) === -1;
    })) throw new Error('TURNSTILE_HOSTNAMES must contain only ReviewRemoval production hostnames.');
  }

  var sheet = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'))
    .getSheetByName(properties.getProperty('SHEET_NAME'));
  if (!sheet) throw new Error('The configured submissions tab was not found.');
  var expected = ['Timestamp', 'Selected Plan', 'Full Name', 'Business Name', 'Email', 'Phone',
    'Preferred Contact', 'Contact Detail', 'Profile URL', 'Review Count', 'Review Links', 'Reason', 'Traffic Source'];
  var headers = sheet.getRange(1, 1, 1, expected.length).getValues()[0];
  if (expected.some(function (header, index) { return headers[index] !== header; })) {
    throw new Error('Keep the existing 12 headers in A1:L1 and add Traffic Source in M1. See FORM-SETUP.md.');
  }
  if (TURNSTILE_PAUSED === true) {
    var pausedSummary = {configuration: 'passed', spreadsheet_headers: 'matched', turnstile: 'paused',
      secret_probe: 'skipped', real_token_validation: 'skipped while paused', email_delivery: 'not tested'};
    console.log(JSON.stringify(pausedSummary));
    return pausedSummary;
  }
  var validSecret = false;
  try {
    var response = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'post', contentType: 'application/x-www-form-urlencoded',
      payload: {secret: properties.getProperty('TURNSTILE_SECRET'), response: 'XXXX.DUMMY.TOKEN.XXXX'},
      muteHttpExceptions: true, followRedirects: false
    });
    var result = response.getResponseCode() === 200 ? JSON.parse(response.getContentText()) : {};
    var errors = result['error-codes'] || [];
    validSecret = result.success === false && errors.indexOf('invalid-input-response') !== -1 &&
      errors.indexOf('invalid-input-secret') === -1;
  } catch (_) { /* Only the generic diagnostic below is returned. */ }
  if (!validSecret) throw new Error('The secret check failed. Verify the matching production secret and Cloudflare connectivity.');
  var summary = {configuration: 'passed', spreadsheet_headers: 'matched', secret_probe: 'passed',
    real_token_validation: 'pending', email_delivery: 'not tested'};
  console.log(JSON.stringify(summary));
  return summary;
}

// Run in the Apps Script editor if a tab appears to match but cannot be found.
// Reads only the destination properties and spreadsheet/tab metadata, not leads.
function diagnoseReviewRemovalSheet() {
  var properties = PropertiesService.getScriptProperties();
  var spreadsheet = SpreadsheetApp.openById(properties.getProperty('SPREADSHEET_ID'));
  var result = {
    spreadsheet_url: spreadsheet.getUrl(),
    configured_tab: properties.getProperty('SHEET_NAME'),
    actual_tabs: spreadsheet.getSheets().map(function (sheet) { return sheet.getName(); })
  };
  console.log('Opened spreadsheet: ' + result.spreadsheet_url);
  console.log('Configured tab: ' + JSON.stringify(result.configured_tab));
  console.log('Actual tabs: ' + JSON.stringify(result.actual_tabs));
  return result;
}

// BEGIN LEAD INPUT RULES
// Required fields and basic field formats only; do not judge lead content.
// Keep this pure function identical in the browser and Apps Script.
function leadInputErrors(data, requireReviewCount) {
  var errors = {};
  function text(name) { return typeof data[name] === 'string' ? data[name].trim() : ''; }
  var name = text('full_name');
  if (!name) errors.full_name = 'Enter your name.';
  var business = text('business_name');
  if (!business) errors.business_name = 'Enter your business name.';

  var contact = text('contact_detail');
  var email = text('email_address') || text('email') || ((/^Email\b/i.test(text('contact_method')) || contact.indexOf('@') !== -1) ? contact : '');
  if (!email || email.length > 254 || /[\u0000-\u0020\u007F]/.test(email) || !/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(email)) errors.email_address = 'Enter a valid email address.';

  var count = text('review_count') || text('reviews_to_remove') || text('review_quantity');
  if ((requireReviewCount || count) && (!/^\d+$/.test(count) || Number(count) < 1 || Number(count) > 50)) {
    errors.review_count = 'Enter a whole number of reviews from 1 to 50.';
  }
  // Names, phone, business_url, review_links and reason have no content filters.
  return errors;
}
// END LEAD INPUT RULES
