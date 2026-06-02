package com.example.backend.service;

import com.example.backend.dto.CollectionDto;
import com.example.backend.entity.Collection;
import com.example.backend.repository.CollectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class CollectionService {

    private final CollectionRepository collectionRepository;

    public List<CollectionDto> getAllCollections() {
        return collectionRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @SuppressWarnings("null")
    public CollectionDto getCollectionById(Long id) {
        Collection collection = collectionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Collection not found with id: " + id));
        return convertToDto(collection);
    }

    public List<CollectionDto> getCollectionsByCategory(String category) {
        return collectionRepository.findByCategory(category).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @SuppressWarnings("null")
    public CollectionDto createCollection(CollectionDto collectionDto) {
        Collection collection = convertToEntity(collectionDto);
        Collection savedCollection = collectionRepository.save(collection);
        return convertToDto(savedCollection);
    }

    @SuppressWarnings("null")
    public CollectionDto updateCollection(Long id, CollectionDto collectionDto) {
        Collection existingCollection = collectionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Collection not found with id: " + id));

        existingCollection.setName(collectionDto.getName());
        existingCollection.setDescription(collectionDto.getDescription());
        existingCollection.setImages(collectionDto.getImages());
        existingCollection.setCategory(collectionDto.getCategory());

        Collection updatedCollection = collectionRepository.save(existingCollection);
        return convertToDto(updatedCollection);
    }

    @SuppressWarnings("null")
    public void deleteCollection(Long id) {
        if (!collectionRepository.existsById(id)) {
            throw new RuntimeException("Collection not found with id: " + id);
        }
        collectionRepository.deleteById(id);
    }

    private CollectionDto convertToDto(Collection collection) {
        return new CollectionDto(
                collection.getId(),
                collection.getName(),
                collection.getDescription(),
                collection.getImages(),
                collection.getCategory()
        );
    }

    private Collection convertToEntity(CollectionDto dto) {
        Collection collection = new Collection();
        collection.setName(dto.getName());
        collection.setDescription(dto.getDescription());
        collection.setImages(dto.getImages());
        collection.setCategory(dto.getCategory());
        return collection;
    }
}
