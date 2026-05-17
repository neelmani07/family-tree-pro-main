import { api } from "./client";
import type { Member, PageResponse, TreeNode, AuthResponse, GalleryImage, NewsUpdate } from "@/lib/types";

// ---- Auth ----
export const adminLogin = (username: string, password: string) =>
  api.post<AuthResponse>("/admin/login", { username, password }).then((r) => r.data);

// ---- Members (public read) ----
export const listMembers = (page = 0, size = 20) =>
  api.get<PageResponse<Member>>("/members", { params: { page, size } }).then((r) => r.data);

export const getMember = (id: string | number) =>
  api.get<Member>(`/members/${id}`).then((r) => r.data);

export const searchMembers = (name: string) =>
  api.get<Member[] | PageResponse<Member>>("/search", { params: { name } }).then((r) => {
    const data: any = r.data;
    return Array.isArray(data) ? data : (data?.content ?? []);
  });

// ---- Tree ----
export const getRootTree = (rootId: string | number, depth = 3) =>
  api.get<TreeNode>(`/tree/root/${rootId}`, { params: { depth } }).then((r) => r.data);

export const getChildrenTree = (parentId: string | number, depth = 1) =>
  api.get<TreeNode[]>(`/tree/children/${parentId}`, { params: { depth } }).then((r) => r.data);

// ---- Admin protected ----
export const createMember = (m: Partial<Member>) =>
  api.post<Member>("/members", m).then((r) => r.data);

export const updateMember = (id: string | number, m: Partial<Member>) =>
  api.put<Member>(`/members/${id}`, m).then((r) => r.data);

export const deleteMember = (id: string | number) =>
  api.delete<void>(`/members/${id}`).then((r) => r.data);

export const uploadPhoto = (id: string | number, file: File) => {
  const fd = new FormData();
  fd.append("file", file);
  return api
    .post<Member>(`/members/${id}/photo`, fd, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((r) => r.data);
};

export const mergeMembers = (sourceMemberId: string | number, targetMemberId: string | number) =>
  api.post<void>("/members/merge", { sourceMemberId, targetMemberId }).then((r) => r.data);

export const addMarriage = (member1Id: string | number, member2Id: string | number) =>
  api
    .post("/marriages", { member1Id, member2Id, marriageDate: null, activeStatus: true })
    .then((r) => r.data);

export const addChildRelation = (parentId: string | number, childId: string | number) =>
  api.post("/relations/child", { parentId, childId }).then((r) => r.data);

// ---- Gallery ----
export const listGalleryImages = (page = 0, size = 24) =>
  api.get<PageResponse<GalleryImage>>("/gallery/images", { params: { page, size } }).then((r) => r.data);

export const uploadGalleryImage = (input: {
  title: string;
  description?: string;
  uploadedBy?: string;
  file: File;
}) => {
  const fd = new FormData();
  fd.append("file", input.file);
  fd.append("title", input.title);
  if (input.description) fd.append("description", input.description);
  if (input.uploadedBy) fd.append("uploadedBy", input.uploadedBy);
  return api
    .post<GalleryImage>("/gallery/images", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((r) => r.data);
};

// ---- Updates ----
export const listUpdates = (page = 0, size = 20) =>
  api.get<PageResponse<NewsUpdate>>("/updates", { params: { page, size } }).then((r) => r.data);

export const listAdminUpdates = (page = 0, size = 50) =>
  api.get<PageResponse<NewsUpdate>>("/admin/updates", { params: { page, size } }).then((r) => r.data);

export const createUpdate = (update: Partial<NewsUpdate>) =>
  api.post<NewsUpdate>("/updates", update).then((r) => r.data);

export const updateNewsUpdate = (id: string | number, update: Partial<NewsUpdate>) =>
  api.put<NewsUpdate>(`/updates/${id}`, update).then((r) => r.data);

export const deleteUpdate = (id: string | number) =>
  api.delete<void>(`/updates/${id}`).then((r) => r.data);
