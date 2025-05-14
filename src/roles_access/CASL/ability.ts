// // src/config/ability.ts
// import { AbilityBuilder, Ability } from '@casl/ability';
// import { User } from '../../user/user.model';
// export function defineAbilityFor(user: User) {
//   const { can, cannot, build } = new AbilityBuilder(Ability);

//   if (user.roles.includes('admin')) {
//     can('manage', 'all');      // full access
//   } else if (user.roles.includes('editor')) {
//     can('read',   'User');
//     can(['create','update'], 'Post');
//     cannot('delete','Post');
//   } else {
//     can('read',   'Post');
//     can('read',   'User', { id: user.id }); // only own profile
//     can('create', 'Order');
//   }

//   return build();
// }
