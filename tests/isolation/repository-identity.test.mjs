import test from 'node:test';
import assert from 'node:assert/strict';
import { isAuthorizedExecutionTarget, LAB_REPOSITORY, repositoryFromGitRemote } from '../../scripts/repository-identity.mjs';

test('Lab identity accepts standard HTTPS and SSH GitHub checkout remotes', () => {
  for (const remote of [
    'https://github.com/JacobHeiner/PlayPrint-Lab',
    'https://github.com/JacobHeiner/PlayPrint-Lab.git',
    'git@github.com:JacobHeiner/PlayPrint-Lab.git',
    'ssh://git@github.com/JacobHeiner/PlayPrint-Lab.git',
  ]) assert.equal(repositoryFromGitRemote(remote), LAB_REPOSITORY, remote);
});

test('Lab identity rejects other repositories, hosts, and malformed remotes', () => {
  for (const remote of [
    'https://github.com/JacobHeiner/PlayPrint',
    'https://github.com.example/JacobHeiner/PlayPrint-Lab.git',
    'https://example.com/JacobHeiner/PlayPrint-Lab.git',
    'https://github.com/JacobHeiner/PlayPrint-Lab/fork',
    'not-a-git-remote',
  ]) assert.notEqual(repositoryFromGitRemote(remote), LAB_REPOSITORY, remote);
});

test('GitHub Actions must match the Lab repository and main ref', () => {
  assert.equal(isAuthorizedExecutionTarget({ inActions: true, repository: LAB_REPOSITORY, ref: 'refs/heads/main' }), true);
  assert.equal(isAuthorizedExecutionTarget({ inActions: true, repository: 'JacobHeiner/PlayPrint', ref: 'refs/heads/main' }), false);
  assert.equal(isAuthorizedExecutionTarget({ inActions: true, repository: LAB_REPOSITORY, ref: 'refs/heads/feature' }), false);
  assert.equal(isAuthorizedExecutionTarget({ inActions: false, branch: 'main' }), true);
  assert.equal(isAuthorizedExecutionTarget({ inActions: false, branch: 'feature' }), false);
});
