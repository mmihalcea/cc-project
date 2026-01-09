package edu.travelerbusiness.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PageResponse<T> {
    private List<T> content;
    private int pageNumber;
    private int pageSize;
    private long totalElements;
    private int totalPages;
    private boolean last;

    public PageResponse(List<T> content) {
        this.content = content;
        this.pageNumber = 0;
        this.pageSize = content.size();
        this.totalElements = content.size();
        this.totalPages = 1;
        this.last = true;
    }
}
