let dcAuthParams = '';

export function setDcAuthParams(params: string | undefined) {
  dcAuthParams = params ?? '';
}

export function getDcAuthParams() {
  return dcAuthParams;
}
