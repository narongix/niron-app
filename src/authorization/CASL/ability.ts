// src/config/ability.ts
import { AbilityBuilder, Ability } from '@casl/ability';
import { User } from '../../user/user.model';
export function defineAbilityFor(user: User) {
    const { can, cannot, build } = new AbilityBuilder(Ability);

    if (user.roles.includes('admin')) {
        // admins can do absolutely everything
        can('manage', 'all');
    } else if (user.roles.includes('moderator')) {
        // editors can read users, but NOT update roles
        can('read', 'User');
        // …other editor permissions…
    } else {
        // regular users only get read on themselves
        can('read', 'User', { id: user.id });
    }

    return build();
}
