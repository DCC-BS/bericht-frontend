import type { ComplaintItemDto } from "~/models/compaint_item";
import { COMPLAINT_ITEMS_STORE, DatabaseService } from "./database_service";

/**
 * Service for managing complaint items in IndexedDB
 */
export class ComplaintsItemDB {
    static $injectKey = "complaintsItemDB";
    static $inject = [DatabaseService.$injectKey];

    constructor(private readonly databaseService: DatabaseService) {}

    /**
     * Get the database instance from the centralized database service
     * @returns Promise resolving to the database instance
     */
    private async getDb(): Promise<IDBDatabase> {
        return await this.databaseService.getDatabase();
    }

    async put(item: ComplaintItemDto): Promise<ComplaintItemDto> {
        const db = await this.getDb();

        const transaction = db.transaction(
            [COMPLAINT_ITEMS_STORE],
            "readwrite",
        );
        const store = transaction.objectStore(COMPLAINT_ITEMS_STORE);
        const request = store.put(item);

        return new Promise((resolve, reject) => {
            request.onsuccess = () => {
                resolve(item);
            };

            request.onerror = (event) => {
                reject(
                    `Failed to store complaint item: ${(event.target as IDBOpenDBRequest).error}`,
                );
            };
        });
    }

    async get(id: string): Promise<ComplaintItemDto> {
        const db = await this.getDb();

        const transaction = db.transaction([COMPLAINT_ITEMS_STORE], "readonly");
        const store = transaction.objectStore(COMPLAINT_ITEMS_STORE);

        const request = store.get(id);

        return new Promise((resolve, reject) => {
            request.onsuccess = () => {
                resolve(request.result);
            };

            request.onerror = (event) => {
                reject(
                    `Failed to get complaint item: ${(event.target as IDBOpenDBRequest).error}`,
                );
            };
        });
    }

    async delete(id: string): Promise<void> {
        const db = await this.getDb();

        const transaction = db.transaction(
            [COMPLAINT_ITEMS_STORE],
            "readwrite",
        );
        const store = transaction.objectStore(COMPLAINT_ITEMS_STORE);

        const request = store.delete(id);

        return new Promise((resolve, reject) => {
            request.onsuccess = () => {
                resolve();
            };

            request.onerror = (event) => {
                reject(
                    `Failed to delete complaint item: ${(event.target as IDBOpenDBRequest).error}`,
                );
            };
        });
    }
}
