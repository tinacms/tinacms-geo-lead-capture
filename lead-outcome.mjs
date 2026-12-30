// A second rejection means the fault is ours (a bad secret, say), so the report
// unlocks rather than trapping the visitor in a retry loop.
const MAX_REJECTIONS = 2;

/**
 * What the lead form should do with a response from /geo/api/lead.
 * @param {number} status HTTP status, or 0 when the request never completed.
 * @param {number} rejections How many 400s this form has had, including this one.
 * @returns {'sent' | 'rate-limited' | 'retry' | 'unsent'}
 */
export const leadOutcome = (status, rejections) => {
  if (status >= 200 && status < 300) {
    return 'sent';
  }
  if (status === 429) {
    return 'rate-limited';
  }
  if (status === 400 && rejections < MAX_REJECTIONS) {
    return 'retry';
  }
  return 'unsent';
};
