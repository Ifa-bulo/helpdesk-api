import { RolesGuard } from './roles.guard';
describe('RolesGuard', () => {
  it('allows routes without role metadata', () => {
    const reflector = { getAllAndOverride: () => undefined } as any;
    const guard = new RolesGuard(reflector);
    const context = { getHandler: () => ({}), getClass: () => ({}) } as any;
    expect(guard.canActivate(context)).toBe(true);
  });
});
