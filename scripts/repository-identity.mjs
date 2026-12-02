export const LAB_REPOSITORY = 'JacobHeiner/PlayPrint-Lab';

const allowedProtocols = new Set(['https:', 'http:', 'ssh:', 'git:']);

export function repositoryFromGitRemote(remote) {
  const value = remote.trim();
  const scp = value.match(/^(?:git@github\.com:|ssh:\/\/git@github\.com\/)([^?#]+)$/i);
  let path;

  if (scp) {
    path = scp[1];
  } else {
    let url;
    try {
      url = new URL(value);
    } catch {
      return null;
    }
    if (url.hostname.toLowerCase() !== 'github.com' || !allowedProtocols.has(url.protocol)) return null;
    if (url.search || url.hash) return null;
    if (url.protocol === 'ssh:' && url.username !== 'git') return null;
    path = url.pathname;
  }

  const repository = path.replace(/^\/+|\/+$/g, '').replace(/\.git$/i, '');
  return /^[^/]+\/[^/]+$/.test(repository) ? repository : null;
}

export function isAuthorizedExecutionTarget({ inActions, repository, ref, branch }) {
  if (inActions) return repository === LAB_REPOSITORY && ref === 'refs/heads/main';
  return branch === 'main';
}
