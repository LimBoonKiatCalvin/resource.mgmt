function deleteResource(id) {
    if (!confirm("Are you sure you want to delete this resource?")) {
        return;
    }

    var request = new XMLHttpRequest();

    request.open("DELETE", "/delete-resource/" + id, true);

    request.onload = function () {
        try {
            const response = JSON.parse(request.responseText);

            if (request.status === 200) {
                alert(response.message);

                // Refresh the resource table
                viewResources();
            } else {
                alert(response.message || "Unable to delete resource.");
            }
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    request.onerror = function () {
        console.error("Network error while deleting resource.");
    };

    request.send();
}
