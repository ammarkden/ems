import { Prisma } from '@prisma/client';

export type UserWithEmployee = Prisma.UserGetPayload<{
  include: {
    employee: {
      include: { department: true };
    };
  };
}>;

export type UsersListResponse = {
  data: UserWithEmployee[];
  total: number;
};
