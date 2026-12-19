function runEvidenceRequest(mode, operation) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("attendance_evidence", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("files");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const database = open.result;
      const transaction = database.transaction("files", mode);
      const request = operation(transaction.objectStore("files"));
      transaction.oncomplete = () => {
        database.close();
        resolve(request.result);
      };
      transaction.onabort = () => {
        database.close();
        reject(transaction.error);
      };
    };
  });
}

export const saveEvidence = (key, file) =>
  runEvidenceRequest("readwrite", (files) => files.put(file, key));

export const getEvidence = (key) =>
  runEvidenceRequest("readonly", (files) => files.get(key));

export const deleteEvidence = (key) =>
  runEvidenceRequest("readwrite", (files) => files.delete(key));

export async function openEvidenceFile(key, fileName) {
  const file = await getEvidence(key);
  if (!file) return null;

  const isPdf =
    file.type === "application/pdf" ||
    (!file.type && /\.pdf$/i.test(fileName || ""));
  const originalFile =
    isPdf && !file.type ? file.slice(0, file.size, "application/pdf") : file;
  const url = URL.createObjectURL(originalFile);

  return {
    url,
    close: () => URL.revokeObjectURL(url),
  };
}
